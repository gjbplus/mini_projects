interface IPropsSliderBar{
    value: number,
    changeValue: (value: number) => void

}

export const SliderBar = ({ value, changeValue } : IPropsSliderBar) => {
    return (
        <div>
            <input type="range" className="w-full" value={value} 
            onChange={e => changeValue( Number(e.target.value))}
            min={10}
            max={25}
            />
        </div>
    )
}