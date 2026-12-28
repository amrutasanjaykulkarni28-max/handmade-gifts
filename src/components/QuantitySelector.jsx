function QuantitySelector({ quantity, onIncrease, onDecrease }) {
    return (
        <div className="quantity-selector d-flex align-items-center gap-3">

            <button
                type="button"
                onClick={onDecrease}
                disabled={quantity <= 1}
            >
                -
            </button>

            <span>{quantity}</span>

            <button
                type="button"
                onClick={onIncrease}
            >
                +
            </button>

        </div>
    );
}

export default QuantitySelector;