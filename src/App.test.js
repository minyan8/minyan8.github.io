import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

test("shows ML experience, research, and project links without an API call", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Yan Min");
  expect(screen.getByText("Alibaba Group")).toBeInTheDocument();
  const research = within(screen.getByRole("region", { name: "Selected research" }));
  expect(research.getAllByRole("link", { name: /^Paper/ })).toHaveLength(4);
  expect(research.getByRole("link", { name: /^Paper · OmniPack/ })).toHaveAttribute(
    "href", "https://arxiv.org/abs/2608.03812"
  );
  expect(research.queryByRole("img")).toBeNull();
  const articles = research.getAllByRole("article");
  expect(articles).toHaveLength(4);
  expect(articles[0]).toHaveTextContent("Towards Scale-Aware");
  expect(articles[0]).toHaveTextContent("Wei Dong*, Yan Min*");
  expect(articles[0]).toHaveTextContent("Co-first authors");
  const coscan = research.getByRole("link", { name: /^CoScan:/ }).closest("article");
  expect(coscan).toHaveTextContent("Wei Dong*, Terry Ji*, Yan Min, Shahram Shirani, Jun Chen, Han Zhou");
  expect(coscan).toHaveTextContent("* Equal contribution");
  expect(research.queryByText(/challenge reports/i)).toBeNull();
  expect(screen.getByRole("link", { name: /RainHistoNet/ })).toHaveAttribute(
    "href", "https://github.com/minyan8/RainHistoNet"
  );
  expect(screen.getByText("Get in touch", { selector: "a" })).toHaveAttribute(
    "href", "mailto:ryanm.sde@gmail.com"
  );
});

test("navigation points to unique sections and closes after selection", () => {
  render(<App />);
  const menu = screen.getByRole("button", { name: "Open menu" });
  fireEvent.click(menu);
  expect(menu).toHaveAttribute("aria-expanded", "true");
  const nav = within(screen.getByRole("navigation"));
  for (const link of nav.getAllByRole("link")) {
    expect(document.querySelectorAll(link.hash)).toHaveLength(1);
  }
  fireEvent.click(nav.getByText("Research"));
  expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("the portrait introduces Yan and personal interests appear in About me", () => {
  render(<App />);
  const home = screen.getByRole("heading", { level: 1 }).closest("section");
  expect(within(home).getByRole("img", { name: /Yan Min/ })).toBeInTheDocument();
  expect(home).not.toHaveTextContent("Outside of work");
  expect(screen.getByRole("region", { name: "About me" })).toHaveTextContent("Outside of work");
});

test("About me links both schools and lists spoken languages last", () => {
  render(<App />);
  const about = within(screen.getByRole("region", { name: "About me" }));
  expect(about.getByRole("link", { name: "Nanjing University" })).toHaveAttribute("href", "https://www.nju.edu.cn/en/");
  expect(about.getByRole("link", { name: "McMaster University" })).toHaveAttribute("href", "https://www.mcmaster.ca/");
  expect(about.getAllByRole("term").map(el => el.textContent)).toEqual([
    "Post-training", "Agents", "Programming", "Languages",
  ]);
  expect(about.getByText("Languages").nextElementSibling).toHaveTextContent("English, Mandarin, French");
});
