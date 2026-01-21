// https://github.com/KervynH/Focused-YouTube/blob/main/main.user.js

















// https://developer.chrome.com/docs?hl=fr
// -> check css from custom homepage extension


















// utils.js
const originalPositions = new Map();

function saveOriginalPosition(el) {
  if (!el || originalPositions.has(el)) return;

  originalPositions.set(el, {
    parent: el.parentNode,
    nextSibling: el.nextSibling
  });
}
function restoreOriginalPositions() {
  originalPositions.forEach((pos, el) => {
    if (!pos.parent) return;

    if (pos.nextSibling) {
      pos.parent.insertBefore(el, pos.nextSibling);
    } else {
      pos.parent.appendChild(el);
    }
  });

  originalPositions.clear();
}
function isHome() {
  return location.pathname === "/";
}

//import { isHome } from './utils.js';
// content.js
// ----------
// Homepage
// ----------
function hideHomePage() {
  const browse = document.querySelector("ytd-browse");
  if (browse) {
    if (isHome())
      browse.style.display = "none";
    else
      setTimeout(() => browse.style.removeProperty("display"), 1000);
  }
}

function hideNotifications() {
  const notificationButton = document.querySelector("ytd-notification-topbar-button-renderer");
  if (notificationButton) {
    notificationButton.style.display = "none";
  }
}

function createSearchContainer() {
  if (document.getElementById("ytk-search-wrapper")) return;

  const container = document.createElement("div");
  container.id = "ytk-search-wrapper";
  container.innerHTML = `
    <div class="ytk-logo"></div>

    <div class="ytk-search-row">
      <div class="ytk-search"></div>
      <div class="ytk-mic"></div>
    </div>
  `;

  // insertion juste après le masthead
  const masthead = document.querySelector("ytd-masthead");
  masthead?.insertAdjacentElement("afterend", container);
}
function moveSearchBar() {
  const search = document.querySelector("yt-searchbox");//#search-form");
  //const searchForm = searchBar.closest("div#center")
  const searchTarget = document.querySelector(".ytk-search");
  const mic = document.querySelector("#voice-search-button");
  const micTarget = document.querySelector(".ytk-mic");
  if (!search || !searchTarget || !mic || !micTarget) return;
  
  saveOriginalPosition(search);
  saveOriginalPosition(mic);
  searchTarget.appendChild(search);
  micTarget.appendChild(mic);
}
function moveLogo() {
  const logo = document.querySelector("ytd-topbar-logo-renderer");
  const wrapper = document.querySelector(".ytk-logo");
  if (!logo || !wrapper) return;
  saveOriginalPosition(logo);
  wrapper.appendChild(logo);
}

var moveByCSS;
function centerSearchBar() {
  if (document.getElementById(".primary")) console.log("found primary");

  if (!isHome()) {
    if (document.getElementById("ytk-search-wrapper")) {
      if (moveByCSS) {
        moveByCSS.remove();
        moveByCSS = null;
      }
      //restoreOriginalPositions();//location.reload();
      document.getElementById("ytk-search-wrapper").remove();
    }
    return;
  }
  // if already created
  if (document.getElementById("ytk-search-wrapper")) return;

  createSearchContainer();
  moveByCSS = document.createElement("style");
  const logoWidth = 300;
  const logoHeight = logoWidth / 3;
  const countryCodeSize = Math.floor(logoWidth / 16);
  moveByCSS.textContent = `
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

//   .ytk-search-wrapper {
//     display: flex;
//     justify-content: center;
//     flex-direction: column;
//     width: 100%;
//     max-width: 720px;
//     gap: 16px;
//   }

//   ytk-logo {
//     display: flex;
//     justify-content: center;
//     align-items: center;
//   }

//   .ytk-search-row {
//     display: flex;
//     justify-content: center;
//     align-items: center;
//     width: 100%;
//     gap: 12px;
//   }
// `
  // .ytk-search {
  //   flex: 1;
  // }
  // `


  // style.textContent = `
  //   #yt-ext-search-container {
  //     display: flex;
  //     justify-content: center;
  //     margin-top: 250px;
  //   }

  //   .yt-ext-search-wrapper {
  //     display: flex;
  //     flex-direction: column;
  //     align-items: stretch;
  //     width: 100%;
  //     max-width: 720px;
  //     gap: 12px;
  //   }

  //   ytd-topbar-logo-renderer {
  //     align-self: center;
  //   }

  //    {
  //     margin: 0 !important;
  //   }

  // `;
  document.head.appendChild(moveByCSS);
  // moveLogo();
  // moveSearchBar();



  // grid = document.querySelector("ytd-rich-grid-renderer");
  // if (!grid) return;
  // const mastheadSearch = document.querySelector("ytd-searchbox");
  // if (!mastheadSearch) return;

  // // container visuel
  // const searchContainer = document.createElement("div");
  // searchContainer.id = "centered-search-container";

  // // déplacer la search bar
  // searchContainer.appendChild(mastheadSearch);

  // // insérer en haut de la grille (à la place des vidéos)
  // grid.prepend(searchContainer);
}

function hideShorts() {
  const entries = document.querySelectorAll("ytm-shorts-lockup-view-model a");
  entries.forEach(link => {
    if (link.getAttribute("href")?.startsWith("/shorts/")) {
      //link.closest("ytm-shorts-lockup-view-model-v2").style.display = "none";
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
//   document
//     .querySelectorAll('yt-formatted-string#guide-section-title')
//     .forEach(title => {
//       if (title.textContent.trim() === "Explorer") {
//         const section = title.closest("ytd-guide-section-renderer");
//         if (section) {
//           section.style.display = "none";
//         }
//       }
//     });
  document.querySelectorAll('ytd-guide-section-renderer[guide-persistent-and-visible]').forEach(section => {
    const links = section.querySelectorAll('a#endpoint');
    for (const link of links) {
      if (link.href.includes('/gaming')) {
        section.style.display = "none";
        break;
      }
    }
  });
}
function hideOtherContentsSection() {
//   document
//     .querySelectorAll('yt-formatted-string#guide-section-title')
//     .forEach(title => {
//       if (title.textContent.trim() === "Explorer") {
//         const section = title.closest("ytd-guide-section-renderer");
//         if (section) {
//           section.style.display = "none";
//         }
//       }
//     });
  document.querySelectorAll('ytd-guide-section-renderer[guide-persistent-and-visible]').forEach(section => {
    const links = section.querySelectorAll('a#endpoint');
    for (const link of links) {
      if (link.href.includes('/premium')) {
        section.style.display = "none";
        break;
      }
    }
  });
}

function hideAds() {
  // const ad = document.querySelector('ytd-search-pyv-renderer');
  // if (ad) {
  //   ad.style.display = "none";
  // }
  // const embeddedAd = document.querySelector('ytd-ad-slot-renderer');
  // if (embeddedAd) {
  //   console.log(embeddedAd)
  //   embeddedAd.style.display = "none";
  // }
  const style = document.createElement("style");
  style.innerHTML = `
  ytd-ad-slot-renderer {
    display: none !important;
  }`;
  document.head.appendChild(style);
}

function hideAll() {
  hideHomePage();
  centerSearchBar();
  hideShorts();
  hideShortsButton();
  hideNotifications();
  //hideExplorerSection();
  //hideOtherContentsSection();
  hideAds();
}
const observer = new MutationObserver(hideAll);
observer.observe(document.body, {
  childList: true,
  subtree: true
});

