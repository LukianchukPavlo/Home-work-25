function createDomElement(tagName, textContent, container) {
    const newElement = document.createElement(tagName);
    newElement.textContent = textContent;
    container.appendChild(newElement);
    return newElement;
}
const container = document.body; 
console.log(createDomElement('p', 'This paragraph has been added to the specified container.', container));



function setUserInfoCookie(key, value) {
    const userInfo = key + "=" + value;
    const encoded = encodeURIComponent(userInfo);
    const expiresDate = new Date();
    expiresDate.setTime(expiresDate.getTime() + 10000);
    const expires = expiresDate.toUTCString();
    const cookieString = "userInfo=" + encoded + "; expires=" + expires + "; path=/";
    document.cookie = cookieString;
    console.log("Cookie userInfo збережено:", userInfo);
}

setUserInfoCookie('language', 'en');

function saveUserInfo(key, value) {
    sessionStorage.setItem(key, value)
    console.log("Saved key: value");
}

function getUserInfo(key) {
    const sessiondata = sessionStorage.getItem(key);
    console.log("Retrieved key: value");
    return sessiondata
    
}

saveUserInfo('username', 'JohnDoe');
console.log(getUserInfo('username')); 