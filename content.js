// https://github.com/KervynH/Focused-YouTube/blob/main/main.user.js

function isHome() {
  return location.pathname === "/";
}

function hideHomePage() {
  const browse = document.querySelector("ytd-browse");
  if (browse) {
    if (isHome())
      browse.style.display = "none";
    else
      setTimeout(() => browse.style.removeProperty("display"), 1000);
  }
}

var centerSearchBarStyle = null;
function centerSearchBar() {
  if (!isHome()) {
    if (centerSearchBarStyle) {
      centerSearchBarStyle.remove();
      centerSearchBarStyle = null;
    }
    return;
  }
  if (centerSearchBarStyle) return;

  centerSearchBarStyle = document.createElement("style");
  const logoWidth = 300;
  const logoHeight = logoWidth / 3;
  const countryCodeSize = Math.floor(logoWidth / 16);
  centerSearchBarStyle.textContent = `
  #logo-icon {
    display: flex !important;
    width: ${logoWidth}px;
    height: ${logoHeight}px;
    position: fixed;
    top: calc(40vh - 180px);
    left: calc((100vw - (${logoWidth}px + 30px)) / 2);
  }
  #country-code {
    display: flex !important;
    font-size: ${countryCodeSize}px;
    position: fixed;
    top: calc(40vh - 160px);
    left: calc((100vw - (${logoWidth}px + 30px)) / 2 + ${logoWidth}px + ${countryCodeSize}px + 15px);
  }
  div#center.style-scope.ytd-masthead {
    display: flex !important;
    width: 40vw;
    position: fixed;
    top: 35vh;
    left: calc((100vw - 40vw - 40px) / 2);
  }`
  document.head.appendChild(centerSearchBarStyle);
}

function hideShorts() {
  const entries = document.querySelectorAll("ytm-shorts-lockup-view-model a");
  entries.forEach(link => {
    if (link.getAttribute("href")?.startsWith("/shorts/")) {
      const shortsSection = link.closest("ytd-rich-shelf-renderer");
      if (shortsSection) shortsSection.style.display = "none";
    }
  });
}

function hideShortsButton() {
  const link = document.querySelector('ytd-guide-entry-renderer a[title="Shorts"]');
  if (link) {
    const entry = link.closest("ytd-guide-entry-renderer");
    if (entry) {
      entry.style.display = "none";
    }
  }
  // Reduced sidebar button
  const entries = document.querySelectorAll("ytd-mini-guide-entry-renderer a#endpoint");
  entries.forEach(link => {
    if (link.getAttribute("href")?.startsWith("/shorts/")) {
      link.closest("ytd-mini-guide-entry-renderer").style.display = "none";
    }
  });
}
function hideExplorerSection() {
  document.querySelectorAll('ytd-guide-section-renderer[guide-persistent-and-visible]').forEach(section => {
    const links = section.querySelectorAll('a#endpoint');
    for (const link of links) {
      if (link.href.includes('channel/UC-9-kyTW8ZkZNDHQJ6FgpwQ')) {
        section.style.display = "none";
        break;
      }
    }
  });
}

function hideInlayedAds() {
  const ads = document.querySelector("ytd-ad-slot-renderer");
  if (ads) ads.style.display = "none";
}

function hideNotificationsButton() {
  const notificationButton = document.querySelector("ytd-notification-topbar-button-renderer");
  if (notificationButton) {
    notificationButton.style.display = "none";
  }
}

function changeLogo() {
  // #TODO: change main page logo to custom svg
}

function changeCountryCode() {
  // document.querySelector("span#country-code").innerText = 'KZ';
  const countryCodeElement = document.querySelector("span#country-code");
  if (countryCodeElement) {
    countryCodeElement.innerText = 'KZ';
  }
}

function hideAll() {
  hideHomePage();
  centerSearchBar();
  hideShorts();
  hideShortsButton();
  hideExplorerSection();
  hideInlayedAds();
  hideNotificationsButton();
}

const observer = new MutationObserver(hideAll);
observer.observe(document.body, {
  childList: true,
  subtree: true
});

changeCountryCode();
