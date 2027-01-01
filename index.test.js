import { expect, test } from "vitest";
import { buildBook, extractPageContent } from "./test-helpers/build-book.js";

const markdownContent = `{% admonition type="notes", iconClassName="fa fa-book", subtitle="This is subtitle" %}
This is a **pen**.
{% endadmonition %}`;

const htmlContent = `<p>
          </p><div class="plugin-admonition plugin-admonition--notes">
            <div class="plugin-admonition-title plugin-admonition-title--notes">
              <i class="fa fa-book"></i>
            </div>
            <div class="plugin-admonition-content plugin-admonition-content--notes">
              <div class="plugin-admonition-subtitle">This is subtitle</div>
              <p>This is a <strong>pen</strong>.</p>

            </div>
          </div>
        <p></p>`;

test("Generate admonition", () => {
  const output = buildBook({
    pluginDir: __dirname,
    bookJson: {
      title: "Test Book",
      plugins: ["admonition"],
    },
    files: {
      "README.md": markdownContent,
      "SUMMARY.md": "# Summary\n\n* [Introduction](README.md)",
    },
  });

  expect(extractPageContent(output.get("index.html"))).toEqual(htmlContent);
});
