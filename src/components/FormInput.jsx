function FormInput({
    label,
    type,
    name,
    placeholder,
    register,
    error,
    rules
}) {
    return (
        <div className="form-input-group mb-3">

            <label htmlFor={name} className="form-label">
                {label}
            </label>

            <input
                type={type}
                id={name}
                placeholder={placeholder}
                {...register(name, rules)}
                className="form-control"
            />

            {error && (
                <small className="text-danger">
                    {error.message}
                </small>
            )}

        </div>
    );
}

export default FormInput;