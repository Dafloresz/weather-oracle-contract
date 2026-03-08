// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {FunctionsClient} from "@chainlink/contracts@1.4.0/src/v0.8/functions/v1_0_0/FunctionsClient.sol";
import {FunctionsRequest} from "@chainlink/contracts@1.4.0/src/v0.8/functions/v1_0_0/libraries/FunctionsRequest.sol";

contract UserWeatherOracle is FunctionsClient {
    using FunctionsRequest for FunctionsRequest.Request;

    struct Weather {
        string city;
        string temperature;
        uint256 timestamp;
    }

    mapping(address => Weather) public userWeather;
    mapping(bytes32 => address) public requestToUser;
    mapping(bytes32 => string) public requestCity;

    bytes32 public lastRequestId;
    uint64 public subscriptionId;

    address router = 0x234a5fb5Bd614a7AA2FfAB244D603abFA0Ac5C5C;
    bytes32 donID = 0x66756e2d617262697472756d2d7365706f6c69612d3100000000000000000000;
    uint32 gasLimit = 300000;

    string public source =
        "const city = args[0];"
        "const apiResponse = await Functions.makeHttpRequest({"
        "url: `https://wttr.in/${city}?format=3&m`,"
        "responseType: 'text'"
        "});"
        "if (apiResponse.error) {"
        "throw Error('Request failed');"
        "}"
        "const { data } = apiResponse;"
        "return Functions.encodeString(data);";

    event WeatherUpdated(
        address user,
        string city,
        string temperature
    );

    constructor(uint64 _subscriptionId) FunctionsClient(router) {
        subscriptionId = _subscriptionId;
    }

function requestTemperature(string memory _city)
    external
    returns (bytes32 requestId)
{
    string[] memory args = new string[](1);
    args[0] = _city;

    FunctionsRequest.Request memory req;
    req.initializeRequestForInlineJavaScript(source);
    req.setArgs(args);

    lastRequestId = _sendRequest(
        req.encodeCBOR(),
        subscriptionId,
        gasLimit,
        donID
    );

    requestToUser[lastRequestId] = msg.sender;
    requestCity[lastRequestId] = _city;
    return lastRequestId;
}

    function fulfillRequest(
        bytes32 requestId,
        bytes memory response,
        bytes memory err
    ) internal override {
        require(err.length == 0, "Chainlink error occurred");

        address user = requestToUser[requestId];
        string memory city = requestCity[requestId];
        string memory temperature = string(response);

        userWeather[user] = Weather({
            city: city,
            temperature: temperature,
            timestamp: block.timestamp
        });

        emit WeatherUpdated(user, city, temperature);
    }

    function getMyWeather() public view returns (Weather memory) {
        return userWeather[msg.sender];
    }

    function getWeather(address user) public view returns (Weather memory) {
        return userWeather[user];
    }
}