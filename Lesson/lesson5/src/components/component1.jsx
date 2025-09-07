import { useState } from "react"

let Component1 = () => {

    let [count, reCount] = useState(0)
    let [input, reInput] = useState("")
    let [check, reCheck] = useState("false")
    let [select, reSelect] = useState("")

    let minusAction = () => {
        reCount(count -= 1)
    }
    let plusAction = () => {
        reCount(count += 1)
    }

    let inpChange = (e) => {
        reInput(e.target.value)
    }

    let chanaction = (e) => {
        reCheck(`${e.target.checked}`)
    }

    let selectAction = (e) => {
        reSelect(e.target.value)
    }

    return <>
        <h1>Number -  {count}</h1> <h3>Check - {check}</h3>
        <br />
        <hr />
        <br />
        <button onClick={minusAction} style={{ padding: "10px", margin: "10px" }}> - </button>
        <button onClick={plusAction} style={{ padding: "10px", margin: "10px" }}> + </button>


        <br />
        <br />
        <br />
        <hr />

        <br />
        <br />
        <input onChange={inpChange} style={{ padding: "5px" }} type="text" placeholder="Enter Text" />
        <h3>Input Value  -  {input}</h3>


        <br />
        <br />
        <br />
        <hr />

        <input onChange={chanaction} type="checkbox" />

        <br />
        <br />
        <br />
        <hr />
        <select onChange={selectAction}>
            <option value="uz">Uzbekistan</option>
            <option value="ru">Russian</option>
            <option value="en">English</option>
        </select>

        <br /><br /><br />
        <h1>{select}</h1>
    </>
}

export default Component1