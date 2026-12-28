(() => {
  const buttonContainer = document.querySelector(".button_container");
  const buttons = [
    { className: "show", text: "Show Data" },
    { className: "cancel", text: "Cancel" },
  ].map(({ className, text }) => {
    const element = document.createElement("BUTTON");
    Object.assign(element, {
      className,
      title: text,
      type: "button",
    });
    element.textContent = text;
    return element;
  });

  buttonContainer.append(...buttons);
})();

const fetchBtn = document.querySelector("button.show");
const cancelBtn = document.querySelector("button.cancel");

const result = document.querySelector(".result");

const MAX_ATTEMPTS = 5;
// 현재 fetch delay 는 5초이므로,
// 시간 초과를 테스트할 때 5000 미만으로 설정할 것
const TIMEOUT_MS = 10_000;

let controller;

const fetchMyData = async () => {
  // 중단된 signal 은 다시 사용할 수 없으므로 요청할 때마다 생성
  controller = new AbortController();
  // 사용자가 취소 버튼을 클릭하거나 일정 시간이 지나면 중단
  const signal = AbortSignal.any([
    controller.signal,
    AbortSignal.timeout(TIMEOUT_MS),
  ]);

  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch("https://httpbin.org/delay/5", { signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (err) {
      if (signal.aborted || attempt === MAX_ATTEMPTS) throw err;
    }
  }
};

fetchBtn.addEventListener("click", async () => {
  fetchBtn.disabled = true;
  result.textContent = "Fetch started...";
  try {
    result.textContent = JSON.stringify(await fetchMyData(), null, 2);
  } catch (err) {
    result.textContent =
      err.name === "AbortError" ? `Fetch canceled: ${err}` : `Fetch failed: ${err}`;
  } finally {
    fetchBtn.disabled = false;
  }
});
cancelBtn.addEventListener("click", () => controller?.abort());
