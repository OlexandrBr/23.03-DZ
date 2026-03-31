const links = document.querySelectorAll("a");

for (let i = 0; i < links.length; i++) {
  const href = links[i].getAttribute("href");

  if (href.startsWith("http://")) {
    links[i].style.borderBottom = "2px dotted #3366cc";
    links[i].style.paddingBottom = "3px";
  }
}