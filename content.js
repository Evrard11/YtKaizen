const HOME_REGEX = /^https:\/\/www\.youtube\.com\/?$/;

function hideHomePage() {
  //if (!HOME_REGEX.test(location.href)) { return; }
  // if (window.location.pathname === "/") { return; }
  //if (window.location.pathname === "/" || window.location.pathname === "/feed/subscriptions") {
      //window.location.href = "https://www.youtube.com/feed/library";
  
  document.querySelectorAll("ytd-rich-grid-renderer")
    .forEach(elt => {
      if (HOME_REGEX.test(location.href))
        elt.style.display = "none"
      else
        elt.style.removeProperty("display")
    });
  
  // const style = document.createElement("style");
  // style.innerHTML = `
  // ytd-rich-grid-renderer {
  //   display: none !important;
  // }`;
  // document.head.appendChild(style);
}

function hideSideBar() {
  //if (!HOME_REGEX.test(location.href)) return;

  const button = document.querySelector(
    'yt-icon-button#guide-button button'
  );
  if (!button) return;
  console.log(button)
  button.setAttribute('aria-pressed', 'false');
  console.log("Hiding sidebar");
}

function hideShorts() {
  const entries = document.querySelectorAll("ytm-shorts-lockup-view-model a");
  entries.forEach(link => {
    if (link.getAttribute("href")?.startsWith("/shorts/")) {
      link.closest("ytm-shorts-lockup-view-model-v2").style.display = "none";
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
  hideSideBar();
  hideShorts();
  hideShortsButton();
  hideExplorerSection();
  hideOtherContentsSection();
  hideAds();
}
const observer = new MutationObserver(hideAll);
observer.observe(document.body, {
  childList: true,
  subtree: true
});

