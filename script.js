document.querySelectorAll("[data-year]").forEach((item) => {
  item.textContent = new Date().getFullYear();
});

const createInstagramLink = (labelText = "@lovelavadainc") => {
  const link = document.createElement("a");
  link.className = "instagram-link";
  link.href = "https://www.instagram.com/lovelavadainc/";
  link.target = "_blank";
  link.rel = "noreferrer";
  link.setAttribute("aria-label", "Love LaVada on Instagram");

  const icon = document.createElement("span");
  icon.className = "instagram-icon";
  icon.setAttribute("aria-hidden", "true");

  link.append(icon);
  if (labelText) {
    const label = document.createElement("span");
    label.textContent = labelText;
    link.append(label);
  }
  return link;
};

const createFacebookLink = (labelText = "Facebook") => {
  const link = document.createElement("a");
  link.className = "facebook-link";
  link.href = "https://www.facebook.com/profile.php?id=61577497346823";
  link.target = "_blank";
  link.rel = "noreferrer";
  link.setAttribute("aria-label", "Love LaVada on Facebook");

  const icon = document.createElement("span");
  icon.className = "facebook-icon";
  icon.setAttribute("aria-hidden", "true");
  link.append(icon);

  if (labelText) {
    const label = document.createElement("span");
    label.textContent = labelText;
    link.append(label);
  }
  return link;
};

document.querySelectorAll("footer > div:nth-child(3)").forEach((contactDetails) => {
  const followRow = document.createElement("div");
  followRow.className = "footer-social";
  const followLabel = document.createElement("span");
  followLabel.textContent = "Connect With Us:";
  followRow.append(followLabel, createInstagramLink(""), createFacebookLink(""));
  contactDetails.append(followRow);
});

document.querySelectorAll('footer a[href^="mailto:"]').forEach((emailLink) => {
  emailLink.classList.add("footer-email-link");
  const icon = document.createElement("span");
  icon.className = "mail-icon";
  icon.setAttribute("aria-hidden", "true");
  emailLink.prepend(icon);
});

const contactCard = document.querySelector(".contact-card");
if (contactCard) {
  const socialRow = document.createElement("div");
  const socialLabel = document.createElement("span");
  socialLabel.textContent = "Instagram";
  socialRow.append(socialLabel, createInstagramLink());
  contactCard.append(socialRow);

  const facebookRow = document.createElement("div");
  const facebookLabel = document.createElement("span");
  facebookLabel.textContent = "Facebook";
  facebookRow.append(facebookLabel, createFacebookLink("Love LaVada, Inc"));
  contactCard.append(facebookRow);
}

const menuButton = document.querySelector(".menu");
const navigation = document.querySelector("#nav");

if (menuButton && navigation) {
  menuButton.setAttribute("aria-label", "Open navigation");
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.classList.toggle("is-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
}

const motionGroups = [
  ".page-title > *",
  ".intro > *",
  ".mission-band > *",
  ".values > *",
  ".board-members-heading",
  ".board-note > *",
  ".resource-box > *",
  ".survey-split > *",
  ".contact-actions > div",
  "footer > div",
  "footer > small"
];

motionGroups.forEach((selector) => {
  document.querySelectorAll(selector).forEach((item, index) => {
    if (!item.hasAttribute("data-reveal")) {
      item.setAttribute("data-reveal", index % 2 ? "right" : "left");
      item.style.setProperty("--reveal-delay", `${Math.min(index * 90, 270)}ms`);
    }
  });
});

const revealItems = document.querySelectorAll("[data-reveal]");

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const header = document.querySelector(".header");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;
  if (header) header.classList.toggle("has-scrolled", currentScroll > 18);
  lastScroll = currentScroll;
}, { passive: true });

// Keep a CSS variable with the sticky header's height (used by the Resources section bar)
const setHeaderHeight = () => {
  const siteHeader = document.querySelector(".header");
  if (siteHeader) document.documentElement.style.setProperty("--header-h", siteHeader.offsetHeight + "px");
};
setHeaderHeight();
window.addEventListener("resize", setHeaderHeight);

// Resources page: highlight the current section in the side menu and the mobile section bar
const resourceToc = document.querySelector(".rg-toc");
const jumpTrack = document.querySelector(".rg-jumpbar-track");
if (resourceToc && "IntersectionObserver" in window) {
  const tocLinks = [...document.querySelectorAll('.rg-toc a[href^="#"], .rg-jumpbar a[href^="#"]')];
  const sectionsById = [...new Set(tocLinks.map((link) => link.getAttribute("href")))].map((id) => document.querySelector(id)).filter(Boolean);
  const tocObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        tocLinks.forEach((link) => link.classList.toggle("is-current", link.getAttribute("href") === "#" + entry.target.id));
        const chip = jumpTrack && jumpTrack.querySelector('a[href="#' + entry.target.id + '"]');
        if (chip && jumpTrack.offsetParent) {
          jumpTrack.scrollTo({ left: chip.offsetLeft - 16, behavior: "smooth" });
        }
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sectionsById.forEach((section) => tocObserver.observe(section));
}

// Board bios: open each full bio in a dialog
document.querySelectorAll(".bio-open").forEach((button) => {
  const dialog = document.getElementById(button.dataset.bio);
  if (!dialog || typeof dialog.showModal !== "function") return;
  button.addEventListener("click", () => dialog.showModal());
  dialog.querySelector(".bio-close")?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

// Donate page: reset the Zeffy form so donors can change their amount
document.querySelector(".donate-restart")?.addEventListener("click", () => {
  const frame = document.querySelector(".zeffy-embed iframe");
  if (frame) frame.src = frame.src;
});
