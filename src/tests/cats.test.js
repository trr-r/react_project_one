import { render, fireEvent, screen } from "@testing-library/react"
import "@testing-library/jest-dom"
import App from "../App"
import axios from "axios"

jest.mock("axios", () => {
  return {
    __esModule: true,
    default: {
      get: jest.fn(),
    },
  }
})

describe("Тестирование запросов", () => {
  beforeEach(()=>{
    jest.clearAllMocks()
  })


  test("Проверка App", async () => {
    const cats = [
      { id: 1, name: "Abyssinian", origin: "Southeast Asia", min_weight: 6.0, max_weight: 10.0, image_link: "https://media.api-ninjas.com/cats/abyssinian.jpg" },
      { id: 2, name: "Bengal Cats", origin: "USA", min_weight: 8.0, max_weight: 17.0, image_link: "https://media.api-ninjas.com/cats/bengal_cats.jpg" }
    ]
    axios.get.mockResolvedValueOnce({
      data: cats,
    })
    render(<App />)
    // expect(screen.getByText("Загрузить котов")).toBeInTheDocument()
    // fireEvent.click(screen.getByText("Загрузить котов"))
    // expect(screen.getByText("Идет загрузка...")).toBeInTheDocument()

    const min_weight = Math.round(cats[1].min_weight / 2.2)
    const max_weight = Math.round(cats[1].max_weight / 2.2)

    const btn_getData = screen.getByText("Загрузить котов")
    fireEvent.click(btn_getData)
    expect(await screen.findByText("Порода: Abyssinian")).toBeInTheDocument()
    expect(await screen.findByText("Происхождение: Southeast Asia")).toBeInTheDocument()
    expect(await screen.findByText("Минимальный вес: 3 кг.")).toBeInTheDocument()
    expect(await screen.findByText("Максимальный вес: 5 кг.")).toBeInTheDocument()
    
    expect(await screen.getAllByRole("img")).toHaveLength(2)

    expect(await screen.findByText(`Минимальный вес: ${min_weight} кг.`)).toBeInTheDocument()
    expect(await screen.findByText(`Максимальный вес: ${max_weight} кг.`)).toBeInTheDocument()


    expect(axios.get).toHaveBeenCalledWith(
      expect.stringContaining("/v1/cats"),
      expect.anything()
    )
  })

  test("Проверка ошибки запроса", async () => {
    axios.get.mockRejectedValueOnce(new Error("Network Error"))
    render(<App />)
    fireEvent.click(screen.getByText("Загрузить котов"))
    expect(await screen.findByText("Произошла ошибка")).toBeInTheDocument()
    expect(await screen.queryByText("Порода: Bengal Cats")).not.toBeInTheDocument()
  })

  test("Проверка состояния загрузки котов", () => {
    axios.get.mockImplementation(() => new Promise(() => {}))
    render(<App />)
    fireEvent.click(screen.getByText("Загрузить котов"))
    expect(screen.getByText("Идет загрузка...")).toBeInTheDocument()
  })

  test("Количество вызовов функций", () => {
    render(<App />)
    fireEvent.click(screen.getByText("Загрузить котов"))
    expect(axios.get).toHaveBeenCalledTimes(1)
  })
})

//Дополнить наши фейковые данные для моков: в объекты можно также добавить ссылку на картинку, 
//происхождение кота, мин и макс вес (все те параметры, которые мы использовали при отрисовке, а потом закоментировали). 
//И после этого вернуть этот код (который отрисовывал доп информацию про котов) и написать несколько доп тестов.
//Например, проверить наличие элементов на странице.
