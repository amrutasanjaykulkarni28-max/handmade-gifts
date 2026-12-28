import { useState } from "react";

function CustomizationForm({ onCustomizationChange }) {

    const [customization, setCustomization] = useState({
        customName: "",
        color: "",
        size: "",
        message: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        const updatedCustomization = {
            ...customization,
            [name]: value
        };

        setCustomization(updatedCustomization);
        onCustomizationChange(updatedCustomization);
    };

    return (
        <div className="customization-form">

            <h5>Customize Your Product</h5>

            <label>Custom Name</label>
            <input
                type="text"
                name="customName"
                className="form-control mb-3"
                placeholder="Enter name"
                value={customization.customName}
                onChange={handleChange}
            />

            <label>Select Color</label>
            <select
                name="color"
                className="form-select mb-3"
                value={customization.color}
                onChange={handleChange}
            >
                <option value="">Choose color</option>
                <option value="Red">Red</option>
                <option value="Blue">Blue</option>
                <option value="Pink">Pink</option>
                <option value="Brown">Brown</option>
            </select>

            <label>Select Size</label>
            <select
                name="size"
                className="form-select mb-3"
                value={customization.size}
                onChange={handleChange}
            >
                <option value="">Choose size</option>
                <option value="Small">Small</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
            </select>

            <label>Special Message</label>
            <textarea
                name="message"
                className="form-control mb-3"
                placeholder="Enter your message"
                value={customization.message}
                onChange={handleChange}
            />

        </div>
    );
}

export default CustomizationForm;