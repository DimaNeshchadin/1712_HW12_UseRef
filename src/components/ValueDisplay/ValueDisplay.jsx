import { useEffect, useRef, useState } from "react"
import style from './ValueDisplay.module.css'

function ValueDisplay() {
    const [value, setValue] = useState('')
    const PreviousValueRef = useRef('')

    const handleChange = (event) => {
        setValue(event.target.value)
    };

    useEffect(() => {
        PreviousValueRef.current = value;
    }, [value]);

    return (
        <div className={style.container}>
            <h1>Current and Previous value</h1>

            <input
                type="text"
                value={value}
                onChange={handleChange}
            />

            <p>Current Value: {value }</p>
            <p>Previus Value: {PreviousValueRef.current }</p>
        </div>
    )
}

export default ValueDisplay