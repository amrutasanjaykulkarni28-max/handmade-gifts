function QauntitySelector({quantity, onIncrease, onDecreased}){
    return(
        <div className="quantity-selector d-flex align-items-center gap-3">
            <button type="button" onClick={onDecreased} disabled={quantity <= 1}>
                -
            </button>
            <span>{quantity}</span>

            <button type="button" onClick={onIncrease}>
                +
            </button>
        </div>
    )
}

export default QauntitySelector