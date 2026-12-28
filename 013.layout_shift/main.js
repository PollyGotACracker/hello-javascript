const result = document.querySelector(".result");
const content = document.querySelector(".content");

const log = (text) => {
  result.textContent += `${text}\n`;
};

const insertBanner = () => {
  const banner = document.createElement("div");
  banner.textContent = "나중에 삽입된 배너";
  content.prepend(banner);
};

const insertImage = () => {
  const image = document.createElement("img");
  image.src = "./images/sparrow.png";
  image.alt = "";
  content.prepend(image);
};

const changeFontSize = () => {
  content.style.fontSize = "2rem";
};

const steps = [
  ["배너 삽입", insertBanner],
  ["크기를 지정하지 않은 이미지 삽입", insertImage],
  ["글자 크기 변경", changeFontSize],
];

if (PerformanceObserver.supportedEntryTypes.includes("layout-shift")) {
  new PerformanceObserver((list) => {
    list.getEntries().forEach(({ value }) => log(`  layout shift: ${value.toFixed(4)}`));
  }).observe({ type: "layout-shift", buffered: true });
} else {
  log("layout-shift 측정을 지원하지 않는 브라우저입니다.");
}

steps.forEach(([name, run], index) => {
  setTimeout(() => {
    log(name);
    run();
  }, (index + 1) * 1500);
});
