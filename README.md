# Ethereum Wallet MetaMask

![HTML5](https://img.shields.io/badge/HTML5-latest-E34F26?style=for-the-badge&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-latest-1572B6?style=for-the-badge&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![Ethers.js](https://img.shields.io/badge/Ethers.js-5.2-2535A0?style=for-the-badge&logo=ethereum&logoColor=white) ![MetaMask](https://img.shields.io/badge/MetaMask-latest-F6851B?style=for-the-badge&logo=metamask&logoColor=white) ![Ethereum](https://img.shields.io/badge/Ethereum-Sepolia-3C3C3D?style=for-the-badge&logo=ethereum&logoColor=white)

## Автор

**Розробник:** Сергій Щербаков
**Email:** sergiyscherbakov@ukr.net
**Telegram:** @s_help_2010

### 💰 Підтримати розробку
Задонатити на каву USDT (BINANCE SMART CHAIN):
**`0xDFD0A23d2FEd7c1ab8A0F9A4a1F8386832B6f95A`**

---

Веб-додаток для управління Ethereum гаманцем з інтеграцією MetaMask. Дозволяє підключатися до MetaMask, переглядати баланс та відправляти ETH транзакції в тестовій мережі Sepolia.

## Функціональність

- **Підключення MetaMask**: Автоматичне підключення до розширення MetaMask браузера
- **Відображення балансу**: Перегляд поточного балансу ETH з точністю до 6 знаків після коми
- **Відображення адреси**: Показ адреси підключеного гаманця
- **Відправка транзакцій**: Можливість відправки ETH на будь-яку адресу
- **Підтримка тестової мережі**: Робота з Sepolia testnet для безпечного тестування

## Технології

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Blockchain**: Ethereum
- **Бібліотеки**:
  - [Ethers.js v5.2](https://docs.ethers.io/v5/) - взаємодія з Ethereum blockchain
- **Wallet**: MetaMask browser extension
- **Network**: Sepolia testnet

## Структура проекту

```
ethereum-wallet-metamask/
│
├── Index.html          # Основна HTML сторінка
├── index.js            # JavaScript логіка додатку
├── styles.css          # Стилі інтерфейсу
├── images/             # Папка з зображеннями
│   ├── 1.jpg
│   └── img001.jpg
└── README.md           # Документація
```

## Архітектура коду

### HTML структура (Index.html)

- **connectWrapper**: Контейнер з кнопками підключення
  - `connectButton`: Кнопка підключення MetaMask
  - `connectBTCButton`: Кнопка підключення BTC (неактивна, для майбутнього розвитку)
- **ethWrapper**: Контейнер гаманця Ethereum (прихований до підключення)
  - Відображення балансу
  - Відображення адреси гаманця
  - Форма відправки транзакцій

### JavaScript модулі (index.js)

#### Глобальні змінні
```javascript
const ethData = {
    provider: null,    // Web3Provider instance
    userAddress: null, // Ethereum адреса користувача
    chainId: null,     // ID blockchain мережі
    signer: null       // Signer для підпису транзакцій
}
```

#### Основні функції

**`onConnect()`**
- Перевіряє наявність MetaMask
- Створює Web3Provider
- Запитує доступ до гаманця через `eth_requestAccounts`
- Отримує signer та network information
- Зберігає дані в об'єкт `ethData`
- Викликає `prepareEthWrapper()` для оновлення UI
- Приховує кнопки підключення, показує wallet container

**`prepareEthWrapper()`**
- Відображає адресу гаманця в UI
- Отримує баланс через `provider.getBalance()`
- Конвертує баланс з wei в ETH через `ethers.utils.formatUnits()`
- Форматує баланс до 6 десяткових знаків
- Оновлює DOM елементи з балансом та адресою

**`onSendEth()`**
- Отримує адресу отримувача з input поля
- Конвертує суму з ETH в wei через `ethers.utils.parseUnits()`
- Створює та відправляє транзакцію через `signer.sendTransaction()`
- Логує hash транзакції в консоль
- Очікує підтвердження через `tx.wait()`
- Показує alert з деталями транзакції
- Оновлює баланс після успішної транзакції

### CSS стилювання (styles.css)

- **Dark theme**: Темна тема (#1c1c1c background)
- **Flexbox layout**: Центрування контенту
- **Purple wallet container**: Фіолетовий контейнер гаманця (#3d1c56)
- **Responsive design**: Адаптивні input поля та кнопки
- **Disabled state**: Стилізація неактивних елементів (BTC button)

## Принципи SOLID застосовані в коді

### 1. Single Responsibility Principle (SRP)
Кожна функція виконує одну конкретну задачу:
- `onConnect()` - тільки підключення до гаманця
- `prepareEthWrapper()` - тільки оновлення UI з даними гаманця
- `onSendEth()` - тільки відправка транзакції

### 2. Open/Closed Principle (OCP)
Код відкритий для розширення:
- Легко додати підтримку інших мереж
- Можна додати BTC wallet без зміни ETH коду
- Структура `ethData` дозволяє додавати нові властивості

### 3. Liskov Substitution Principle (LSP)
Використання абстракцій Web3Provider:
- Будь-який provider, що відповідає інтерфейсу, може замінити поточний
- Signer можна замінити іншою реалізацією

### 4. Interface Segregation Principle (ISP)
Інтерфейси розділені за призначенням:
- Provider для читання даних
- Signer для підпису транзакцій
- Кожен модуль використовує тільки потрібні методи

### 5. Dependency Inversion Principle (DIP)
Залежність від абстракцій:
- Використання Ethers.js як абстракції над Ethereum
- Залежність від інтерфейсів provider/signer, а не конкретних реалізацій

**Примітка**: Для повнішого дотримання DIP можна створити окремий модуль-обгортку для Ethers.js, щоб верхній рівень не залежав безпосередньо від бібліотеки.

## Встановлення та запуск

### Передумови

1. **Node.js** (опціонально, для local server)
2. **MetaMask extension** встановлений в браузері ([Chrome](https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn), [Firefox](https://addons.mozilla.org/en-US/firefox/addon/ether-metamask/))
3. **Sepolia testnet ETH** для тестування транзакцій

### Варіант 1: Запуск через WebStorm/IntelliJ IDEA

1. Відкрийте проект в WebStorm
2. Відкрийте `Index.html`
3. Клікніть на іконку браузера в правому верхньому куті редактора
4. Виберіть браузер для запуску
5. Додаток запуститься на вбудованому dev server

### Варіант 2: Запуск через Live Server (VS Code)

1. Встановіть розширення "Live Server" в VS Code
2. Відкрийте папку проекту
3. Клік правою кнопкою на `Index.html`
4. Виберіть "Open with Live Server"

### Варіант 3: Простий HTTP сервер

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (потрібен http-server: npm install -g http-server)
http-server -p 8000
```

Відкрийте браузер на `http://localhost:8000`

### Важливо!

**Додаток ПОВИНЕН працювати через сервер**, а не через `file://` протокол. MetaMask не працює з файлами, відкритими напряму через file system.

## Налаштування MetaMask

### 1. Перемикання на Sepolia testnet

1. Відкрийте MetaMask
2. Клікніть на dropdown з назвою мережі (зверху)
3. Увімкніть "Show test networks" в Settings
4. Виберіть "Sepolia test network"

### 2. Отримання тестових ETH

Використайте один з faucet сервісів:

- [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)
- [Infura Sepolia Faucet](https://www.infura.io/faucet/sepolia)
- [QuickNode Faucet](https://faucet.quicknode.com/ethereum/sepolia)

Зазвичай видають 0.5 - 1 ETH для тестування.

## Використання додатку

### Крок 1: Підключення гаманця

1. Відкрийте додаток в браузері
2. Натисніть кнопку "Connect Metamask"
3. В popup вікні MetaMask підтвердіть підключення
4. Додаток відобразить ваш баланс та адресу

### Крок 2: Відправка транзакції

1. Введіть адресу отримувача в поле "Receiver"
2. Введіть суму в ETH в поле "Amount"
3. Натисніть кнопку "Send"
4. Підтвердіть транзакцію в MetaMask popup
5. Дочекайтеся підтвердження транзакції
6. Hash транзакції з'явиться в alert
7. Баланс автоматично оновиться

### Крок 3: Перевірка транзакції

Перевірте транзакцію на Sepolia Etherscan:

```
https://sepolia.etherscan.io/tx/YOUR_TRANSACTION_HASH
```

## Код та пояснення

### Підключення до MetaMask

```javascript
const onConnect = async () => {
    // Перевірка наявності MetaMask
    if(!window.ethereum) {
        alert('Please install MetaMask');
        return;
    }

    // Створення Web3 Provider
    const provider = new ethers.providers.Web3Provider(window.ethereum);

    // Запит доступу до гаманця
    await provider.send('eth_requestAccounts', []);

    // Отримання signer та network info
    const signer = provider.getSigner();
    const network = await provider.getNetwork();

    // Збереження даних
    ethData.provider = provider;
    ethData.signer = signer;
    ethData.userAddress = await signer.getAddress();
    ethData.chainId = network.chainId;

    // Оновлення UI
    prepareEthWrapper();
    connectButton.parentElement.style.display = 'none';
    ethWrapper.style.display = 'block';
}
```

### Відправка транзакції

```javascript
const onSendEth = async () => {
    const sendToValue = ethSendTo.value;

    // Конвертація суми з ETH в wei (1 ETH = 10^18 wei)
    const sendAmountValue = ethers.utils.parseUnits(ethSendAmount.value, 18);

    // Відправка транзакції
    const tx = await ethData.signer.sendTransaction({
        to: sendToValue,
        value: sendAmountValue
    });

    console.log("Hash:", tx.hash);

    // Очікування підтвердження
    const result = await tx.wait();

    alert(`Sending ${ethSendAmount.value} ETH to ${sendToValue}`);

    // Оновлення балансу
    prepareEthWrapper();
}
```

### Отримання та відображення балансу

```javascript
const prepareEthWrapper = async () => {
    // Відображення адреси
    ethAccount.textContent = ethData.userAddress;

    // Отримання балансу в wei
    const balance = await ethData.provider.getBalance(ethData.userAddress);

    // Конвертація з wei в ETH
    const balanceForUI = ethers.utils.formatUnits(balance, 18);

    // Форматування до 6 знаків після коми
    ethBalance.textContent = Number(balanceForUI).toFixed(6);
}
```

## Безпека

### Важливі моменти:

1. **Приватний ключ**: Ніколи не зберігається в коді, управляється MetaMask
2. **Підтвердження транзакцій**: Всі транзакції підтверджуються користувачем через MetaMask
3. **HTTPS**: Для production обов'язково використовувати HTTPS
4. **Валідація input**: Додайте додаткову валідацію адрес та сум
5. **Gas limit**: Для production додайте контроль gas limit та gas price

### Рекомендації для production:

```javascript
// Додати валідацію Ethereum адреси
if (!ethers.utils.isAddress(sendToValue)) {
    alert('Invalid Ethereum address');
    return;
}

// Додати перевірку мережі
if (ethData.chainId !== 11155111) { // Sepolia chainId
    alert('Please switch to Sepolia testnet');
    return;
}

// Додати обробку помилок
try {
    const tx = await ethData.signer.sendTransaction({...});
} catch (error) {
    if (error.code === 4001) {
        alert('Transaction rejected by user');
    } else {
        alert('Transaction failed: ' + error.message);
    }
}
```

## Можливі покращення

### Frontend
- [ ] Додати відображення історії транзакцій
- [ ] Додати QR код для адреси гаманця
- [ ] Додати можливість сканування QR кодів для адрес отримувачів
- [ ] Додати калькулятор gas fees
- [ ] Додати progress bar під час транзакції
- [ ] Додати нотифікації замість alert
- [ ] Додати multi-language support

### Backend/Smart Contracts
- [ ] Інтеграція з ERC-20 токенами
- [ ] Підтримка NFT (ERC-721, ERC-1155)
- [ ] Swap функціональність (DEX integration)
- [ ] Staking можливості

### Безпека
- [ ] Rate limiting для запитів
- [ ] Input санітизація
- [ ] CSP headers
- [ ] Аудит smart contracts (якщо додаються)

### UX/UI
- [ ] Темна/світла тема
- [ ] Адаптивний дизайн для мобільних
- [ ] Анімації та transitions
- [ ] Loading states
- [ ] Error boundaries

## Troubleshooting

### Проблема: MetaMask не підключається

**Рішення:**
- Перевірте, що MetaMask встановлений
- Перевірте, що додаток запущений через сервер (не file://)
- Оновіть MetaMask до останньої версії
- Перезавантажте браузер

### Проблема: Транзакція не відправляється

**Рішення:**
- Перевірте баланс (має бути достатньо ETH + gas)
- Перевірте, що адреса отримувача валідна
- Перевірте, що підключені до Sepolia testnet
- Подивіться помилки в консолі браузера (F12)

### Проблема: Баланс не оновлюється

**Рішення:**
- Дочекайтеся підтвердження транзакції (може зайняти 15-30 секунд)
- Оновіть сторінку
- Перевірте транзакцію на Etherscan

## Корисні посилання

- [Ethers.js документація](https://docs.ethers.io/v5/)
- [MetaMask документація](https://docs.metamask.io/)
- [Ethereum документація](https://ethereum.org/en/developers/docs/)
- [Sepolia Testnet](https://sepolia.dev/)
- [Sepolia Etherscan](https://sepolia.etherscan.io/)

## Ліцензія

Цей проект створений для освітніх цілей.
