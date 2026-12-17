// "Try the example" and "Try a tampered copy" on /verify (t39, 17.12.2026).
// The two example records sit in this page as JSON data blocks, so the
// page's CSP can keep connect-src 'none': nothing is fetched. A click hands
// the file to the same input a person would use, and verify.js does the rest.
document.querySelectorAll("[data-example]").forEach(function (b) {
  b.addEventListener("click", function () {
    var src = document.getElementById(b.getAttribute("data-example"));
    var input = document.getElementById("record");
    if (!src || !input || typeof DataTransfer !== "function") return;
    var dt = new DataTransfer();
    dt.items.add(new File([src.textContent], b.getAttribute("data-name"), { type: "application/json" }));
    input.files = dt.files;
    input.dispatchEvent(new Event("change"));
  });
});
