document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lmc-copy-button").forEach((button) => {
        button.addEventListener("click", async () => {
            const codeElement = document.getElementById(button.dataset.copyTarget);

            if (!codeElement) return;

            const code = Array.from(codeElement.querySelectorAll(".lmc-code-row"), (row) => {
                const label = row.querySelector(".lmc-code-label")?.textContent.trim() ?? "";
                const instruction = row.querySelector(".lmc-code-instruction")?.textContent.trim() ?? "";

                return [label, instruction].filter(Boolean).join(" ");
            }).join("\n");

            try {
                await navigator.clipboard.writeText(code);
            } catch {
                const textArea = document.createElement("textarea");
                textArea.value = code;
                textArea.setAttribute("readonly", "");
                textArea.style.position = "fixed";
                textArea.style.opacity = "0";

                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand("copy");
                textArea.remove();
            }

            const originalText = button.textContent;
            button.textContent = "Copied!";
            button.classList.add("copied");

            window.setTimeout(() => {
                button.textContent = originalText;
                button.classList.remove("copied");
            }, 1800);
        });
    });
});
