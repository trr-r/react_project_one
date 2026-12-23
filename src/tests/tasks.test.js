import { render, fireEvent, screen } from "@testing-library/react"
import "@testing-library/jest-dom"
import App from "../App"

test("Проверка текста", () => {
  render(<App />)
  expect(screen.getByText("Укажите текст задачи:")).toBeInTheDocument()
  expect(screen.getByText("Количество задач: 2")).toBeInTheDocument()
})

test("Проверка ввода", () => {
  render(<App />)
  const input = screen.getByRole("textbox")
  const btn = screen.getByText("Добавить")
  fireEvent.change(input, { target: { value: "Купить молоко" } })
  fireEvent.click(btn)
  expect(screen.getByText("Количество задач: 3")).toBeInTheDocument()
})

test("Удалить все задачи", () => {
  render(<App />)
  const input = screen.getByRole("textbox")
  const btn = screen.getByText("Добавить")
  fireEvent.change(input, { target: { value: "Купить воду" } })
  fireEvent.click(btn)
  const btnsDelete = screen.getAllByText("X")
  for (let el of btnsDelete) {
    fireEvent.click(el)
  }
  expect(screen.getByText("Количество задач: 0")).toBeInTheDocument()
})

test("Удалить одну задачу", () => {
  render(<App />)
  const input = screen.getByRole("textbox")
  const btn = screen.getByText("Добавить")
  fireEvent.change(input, { target: { value: "Купить хлеб" } })
  fireEvent.click(btn)
  fireEvent.change(input, { target: { value: "Купить торт" } })
  fireEvent.click(btn)
  const btnsDelete = screen.getAllByText("X")
  fireEvent.click(btnsDelete[0])
  fireEvent.change(input, { target: { value: "Купить торт" } })
  fireEvent.click(btn)
  expect(screen.getByText("Количество задач: 4")).toBeInTheDocument()
})

test("Редактирование задачи", () => {
  render(<App/>)
  const task = screen.getByTestId("1")
  // fireEvent.doubleClick(task)
  // fireEvent.change(task, { target: { value: "Купить хлеб" } })
  // fireEvent.keyPress(task)
  console.log(task)
})