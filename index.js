const ethWrapper = document.getElementById('ethWrapper');
const ethBalance = document.getElementById('ethBalance');
const ethAccount = document.getElementById('ethAccount');
const ethSendTo = document.getElementById('ethSendTo');
const ethSendAmount = document.getElementById('ethSendAmount');
const ethSendButton = document.getElementById('ethSendButton');
const connectButton = document.getElementById('connectButton');
const connectBTCButton = document.getElementById('connectBTCButton');

const ethData = {
    provider: null,
    userAddress: null,
    chainId: null
}

const prepareEthWrapper = async () => {
    ethAccount.textContent = ethData.userAddress;
    const balance = await ethData.provider.getBalance(ethData.userAddress);
    const balanceForUI = ethers.utils.formatUnits(balance, 18);
    ethBalance.textContent = Number(balanceForUI).toFixed(6);
}

const onSendEth = async () => {
    const sendToValue = ethSendTo.value;
    const sendAmountValue = ethers.utils.parseUnits(ethSendAmount.value, 18);
    const tx = await ethData.signer.sendTransaction({
        to: sendToValue,
        value: sendAmountValue
    });
    console.log("Hash:", tx.hash);
    const result = await tx.wait();
    console.log(`Sending ${ethSendAmount.value} ETH to ${sendToValue}`);
    alert(`Sending ${ethSendAmount.value} ETH to ${sendToValue}`);
    prepareEthWrapper();
}

const onConnect = async () => {
    if(!window.ethereum) {
        alert('Please install MetaMask');
        return;
    }

    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send('eth_requestAccounts', []);

    const signer = provider.getSigner();
    const network = await provider.getNetwork();

    ethData.provider = provider;
    ethData.signer = signer;

    ethData.userAddress = await signer.getAddress();
    ethData.chainId = network.chainId;

    prepareEthWrapper();
    connectButton.parentElement.style.display = 'none';
    ethWrapper.style.display = 'block';
}

ethSendButton.addEventListener('click', onSendEth);
connectButton.addEventListener('click', onConnect);
