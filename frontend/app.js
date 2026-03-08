// 0xSeuEnderecoDoContratoAqui, cole após o deploy
const contractAddress = "0x83a553AaaA4205c49663657A768a48d5CfB43D86";  
// cole o ABI completo aqui (do Remix ou Hardhat)
const abi = [  
  [
	{
		"inputs": [
			{
				"internalType": "uint64",
				"name": "_subscriptionId",
				"type": "uint64"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [],
		"name": "EmptyArgs",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "EmptySource",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NoInlineSecrets",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "OnlyRouterCanFulfill",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			}
		],
		"name": "RequestFulfilled",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			}
		],
		"name": "RequestSent",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "city",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "temperature",
				"type": "string"
			}
		],
		"name": "WeatherUpdated",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "getMyWeather",
		"outputs": [
			{
				"components": [
					{
						"internalType": "string",
						"name": "city",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "temperature",
						"type": "string"
					},
					{
						"internalType": "uint256",
						"name": "timestamp",
						"type": "uint256"
					}
				],
				"internalType": "struct UserWeatherOracle.Weather",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			}
		],
		"name": "getWeather",
		"outputs": [
			{
				"components": [
					{
						"internalType": "string",
						"name": "city",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "temperature",
						"type": "string"
					},
					{
						"internalType": "uint256",
						"name": "timestamp",
						"type": "uint256"
					}
				],
				"internalType": "struct UserWeatherOracle.Weather",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "requestId",
				"type": "bytes32"
			},
			{
				"internalType": "bytes",
				"name": "response",
				"type": "bytes"
			},
			{
				"internalType": "bytes",
				"name": "err",
				"type": "bytes"
			}
		],
		"name": "handleOracleFulfillment",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "lastRequestId",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "requestCity",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_city",
				"type": "string"
			}
		],
		"name": "requestTemperature",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "requestId",
				"type": "bytes32"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "requestToUser",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "source",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "subscriptionId",
		"outputs": [
			{
				"internalType": "uint64",
				"name": "",
				"type": "uint64"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "userWeather",
		"outputs": [
			{
				"internalType": "string",
				"name": "city",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "temperature",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]
];

// Variáveis globais
let provider;
let signer;
let contract;

// Endereço do contrato (substitua!) esse é do meu!
const CONTRACT_ADDRESS = "0x83a553AaaA4205c49663657A768a48d5CfB43D86";

// Função para conectar wallet
async function connectWallet() {
  if (window.ethereum) {
    try {
      provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      signer = await provider.getSigner();
      const account = await signer.getAddress();
      document.getElementById("account").innerText = `Conectado: ${account.slice(0,6)}...${account.slice(-4)}`;

      // Instancia o contrato
      contract = new ethers.Contract(CONTRACT_ADDRESS, abi, signer);

      // Carrega weather atual
      await loadMyWeather();
    } catch (error) {
      console.error("Erro ao conectar:", error);
      alert("Falha ao conectar wallet. Verifique MetaMask.");
    }
  } else {
    alert("Instale MetaMask para usar!");
  }
}

// Carregar temperatura salva
async function loadMyWeather() {
  try {
    const weather = await contract.getMyWeather();
    const display = document.getElementById("weatherDisplay");
    if (weather.city === "") {
      display.innerText = "Nenhuma temperatura salva ainda.";
    } else {
      display.innerText = `Cidade: ${weather.city} | Temp: ${weather.temperature} | Atualizado: ${new Date(Number(weather.timestamp) * 1000).toLocaleString()}`;
    }
  } catch (error) {
    console.error("Erro ao carregar weather:", error);
    document.getElementById("weatherDisplay").innerText = "Erro ao carregar.";
  }
}

// Pedir temperatura (chama o contrato)
async function requestTemperature() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) {
    alert("Digite uma cidade!");
    return;
  }

  if (!contract) {
    alert("Conecte a wallet primeiro!");
    return;
  }

  try {
    const tx = await contract.getTemperature(city);  // ou requestTemperature, dependendo do nome da função
    console.log("Transação enviada:", tx.hash);
    alert(`Requisição enviada! Tx: ${tx.hash}\nAguarde ~30s para o Chainlink responder.`);

    // Opcional: escutar evento de conclusão
    contract.on("WeatherUpdated", (user, city, temp) => {
      if (user.toLowerCase() === signer.address.toLowerCase()) {
        alert(`Atualizado! ${city}: ${temp}`);
        loadMyWeather();  // recarrega
      }
    });

  } catch (error) {
    console.error("Erro na requisição:", error);
    alert("Falha: " + (error.reason || error.message));
  }
}

// Eventos dos botões
document.getElementById("connectWallet").addEventListener("click", connectWallet);
document.getElementById("requestTemp").addEventListener("click", requestTemperature);

// Carrega ao abrir (se já conectado)
window.addEventListener("load", async () => {
  if (window.ethereum && window.ethereum.selectedAddress) {
    await connectWallet();
  }
});