import { render, fireEvent, screen } from "@testing-library/react"
import "@testing-library/jest-dom"
import App from "../App"
import AddTasks from "../components/AddTasks"
import ListTasks from "../components/ListTasks"
import TodoList from "../components/TodoList"

test("Проверка текста", () => {
  render(<App />)
  expect(screen.getByText("Укажите текст задачи:")).toBeInTheDocument()
  expect(screen.getByText("Количество задач: 2")).toBeInTheDocument()
})

test("Проверка текста", () => {
  render(<App />)
  const input = screen.getByRole("textbox")
  const btn = screen.getByText("Добавить")
  fireEvent.change(input, {target: { value: "Купить молоко" },})
  fireEvent.click(btn)
  expect(screen.getByText("Количество задач: 3")).toBeInTheDocument()
})
