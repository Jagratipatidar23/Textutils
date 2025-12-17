import React, {useState} from 'react'

export default function TextForms(props) {
    const handleUpclick = ()=>{
        // console.log("Upper case was clicked! + text")
        let newText= text.toUpperCase();
        setText(newText)
        props.showAlert("Convert to Uppercase","success");
    }
    const handleLoclick = ()=>{
        // console.log("Lower case was clicked! + text")
        let newText= text.toLowerCase();
        setText(newText)
        props.showAlert("Convert to Lowercase","success");
    }
    const handleClearText = ()=>{
        let newText=('');
        setText(newText)
        props.showAlert("Text Cleared","success");
    }
    const handleOnChange = (event)=>{
        // console.log("On changed!")
        setText(event.target.value)
        props.showAlert("Change The Text","success");
    }
    const handleCopy = () =>{
        console.log("I am copy");
        var text = document.getElementById("myBox");
        text.select();
        text.setSelectionRange(0, 9999);
        navigator.clipboard.writeText(text.value);
        props.showAlert("Copy to Clipboard","success");
    }
    const handleExtraSpaces = () =>{
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "))
        props.showAlert("Removed Extra Spaces","success");
    }
    const [text , setText] = useState('');
    // setText{"New text here"}
    return (
        <>
        <div className="container" style={{ backgroundColor:props.mode === 'dark'?'white':'#224a76'}}>
            <h1>{props.heading}</h1>
            <div className="mb-3">
            <textarea className="form-control"  value={text} onChange={handleOnChange} 
            style={{ backgroundColor:props.mode === 'dark'?'grey':'white',
            color:props.mode === 'dark'?'white':'#224a76'}}id="myBox"rows="8"></textarea>
            </div>
            <button className="btn btn-primary mx-1" onClick={handleUpclick} >Convert to uppercase</button>
            <button className="btn btn-primary mx-1" onClick={handleLoclick}>Convert to lowercase</button>
            <button className="btn btn-primary mx-1" onClick={handleClearText}>Clear Text</button>
            <button className="btn btn-primary mx-1" onClick={handleCopy}>Copy Text</button>
            <button className="btn btn-primary mx-1" onClick={handleExtraSpaces}>Remove extra spaces</button>
        </div>    
        <div className="container my-3" style={{ backgroundColor:props.mode === 'dark'?'white':'#224a76'}}>
            <h1> Your Text Summary </h1>
            <p> {text.split(" ").length} words and {text.length} character</p>
            <p> {0.008 * text.split(" ").length } Minutes read words </p>
            <h2>Preview</h2>
            <p>{text}</p>
        </div>
        </>
    )
}
