import mugImage from '../assets/Images/handmade-ceramic-mug.jpg';
import woodenNamePlate from '../assets/Images/personalized-wooden-nameplate.jpg';
import EcoFriendlyCorporateGift from '../assets/Images/eco-friendly-corporate-gift.jpg';
import cottonPuch from '../assets/Images/customized-cotton-pouch.jpg';
import CustomizedDeskOrganizer from '../assets/Images/customized-wooden-desk-organizer.jpg';
import EmployeeAppreciationHamper from '../assets/Images/employee-appreciation-hamper.jpg';
import EngravedWoodenPen from '../assets/Images/engraved-wooden-pen.jpg';
import HandmadeJuteToteBag from '../assets/Images/handmade-jute-bag.jpg';
import HandmadeResinKeychain from '../assets/Images/handmade-resin-keychain.jpg';
import MecrameWallHanging from '../assets/Images/handmade-mecrame-wall-hanging.jpg';
import PersonlizedNotebook from '../assets/Images/personalized-notebook.jpg';
import HandmadeFestiveGiftBox from '../assets/Images/handmade-festive-gift-box.jpg';
import CorporateWelcomeKit from '../assets/Images/corporate-welcome-kit.jpg'
import PhotoFrame from '../assets/Images/personalized-photo-frame.webp'
import HandCraftedSoycandle from '../assets/Images/hand-crafted-soy-candle.jpg'


const image = (label) =>
    `https://placehold.co/600x450/fde8ee/7a1f3d?text=${encodeURIComponent(label)}`;


const textField = (key, label, placeholder, required = true) => ({
    key,
    label,
    type: 'text',
    placeholder,
    required
});

const selectField = (key, label, options, required = true) => ({
    key,
    label,
    type: 'select',
    options,
    required
});


const products = [

    // 1. Hand-painted Ceramic Mug
    {
        id: 1,
        name: 'Hand-painted Ceramic Mug',
        category: 'Home Décor / Drinkware',
        price: 399,
        image: mugImage,
        rating: 4.6,
        featured: true,
        description: 'A glossy ceramic mug painted by hand, perfect for morning chai or coffee.',
        customization: [
            textField('name', 'Name or Short Text', 'Enter your name'),
            selectField('colour', 'Colour', ['Red', 'Blue', 'Green', 'Black', 'White'])
        ]
    },

    // 2. Personalized Wooden Nameplate
    {
        id: 2,
        name: 'Personalized Wooden Nameplate',
        category: 'Home Décor',
        price: 899,
        image: woodenNamePlate,
        rating: 4.8,
        featured: true,
        description: 'A beautifully handcrafted wooden nameplate personalized with your family name or preferred text.',
        customization: [
            textField('name', 'Name or Short Text', 'Enter your name'),
            selectField('size', 'Size', ['Small', 'Medium', 'Large']),
            selectField('colour', 'Colour', ['Natural Wood', 'Dark Brown', 'Walnut', 'White'])
        ]
    },

    // 3. Handmade Jute Tote Bag
    {
        id: 3,
        name: 'Handmade Jute Tote Bag',
        category: 'Accessories',
        price: 549,
        image: HandmadeJuteToteBag,
        rating: 4.5,
        description: 'A stylish eco-friendly handmade jute tote bag suitable for shopping and everyday use.',
        customization: [
            textField('name', 'Name', 'Enter your name'),
            selectField('size', 'Size', ['Small', 'Medium', 'Large']),
            selectField('finish', 'Finish', ['Natural', 'Printed', 'Embroidered'])
        ]
    },

    // 4. Macramé Wall Hanging
    {
        id: 4,
        name: 'Macramé Wall Hanging',
        category: 'Home Décor',
        price: 799,
        image: MecrameWallHanging,
        rating: 4.7,
        description: 'A beautiful handmade macramé wall hanging that adds an artistic touch to your home.',
        customization: [
            selectField('colour', 'Colour', ['White', 'Beige', 'Brown', 'Green']),
            textField('printedText', 'Printed Text', 'Enter your preferred text')
        ]
    },

    // 5. Customized Photo Frame
    {
        id: 5,
        name: 'Customized Photo Frame',
        category: 'Personalized Gifts',
        price: 499,
        image: PhotoFrame,
        rating: 4.6,
        description: 'A personalized photo frame designed to preserve your special memories.',
        customization: [
            {
                key: 'photo',
                type: 'file',
                label: 'Upload Photo',
                required: false
            },
            textField('text', 'Enter Text', 'Enter your preferred text', false),
            selectField('frameColour', 'Frame Colour', ['Grey', 'Chocolate', 'Yellow', 'White'])
        ]
    },

    // 6. Handcrafted Soy Candle
    {
        id: 6,
        name: 'Handcrafted Soy Candle',
        category: 'Home Fragrance',
        price: 349,
        image: HandCraftedSoycandle,
        rating: 4.7,
        description: 'A handcrafted soy candle that creates a relaxing atmosphere with a pleasant fragrance.',
        customization: [
            selectField('fragrance', 'Choose Fragrance', ['Lavender', 'Rose', 'Vanilla', 'Sandalwood']),
            selectField('jarColour', 'Jar Colour', ['White', 'Black', 'Pink', 'Transparent'])
        ]
    },

    // 7. Handmade Resin Keychain
    {
        id: 7,
        name: 'Handmade Resin Keychain',
        category: 'Accessories',
        price: 199,
        image: HandmadeResinKeychain,
        rating: 4.5,
        description: 'A beautiful handmade resin keychain personalized with your name or initials.',
        customization: [
            textField('name', 'Name or Initial', 'Enter your name or initial'),
            selectField('colour', 'Choose Colour', ['Pink', 'Blue', 'Purple', 'Red', 'Transparent'])
        ]
    },

    // 8. Personalized Notebook
    {
        id: 8,
        name: 'Personalized Notebook',
        category: 'Stationery',
        price: 299,
        image: PersonlizedNotebook,
        rating: 4.6,
        description: 'A personalized notebook with a customized name or initial and your preferred colour.',
        customization: [
            textField('name', 'Name or Initial', 'Enter your name or initial'),
            selectField('colour', 'Choose Colour', ['White', 'Black', 'Pink', 'Blue', 'Brown'])
        ]
    },

    // 9. Engraved Wooden Pen
    {
        id: 9,
        name: 'Engraved Wooden Pen',
        category: 'Corporate Gifts',
        price: 249,
        image: EngravedWoodenPen,
        rating: 4.5,
        description: 'An elegant handcrafted wooden pen personalized with your preferred engraving text.',
        customization: [
            textField('engravingText', 'Engraving Text', 'Enter engraving text')
        ]
    },

    // 10. Corporate Welcome Kit
    {
        id: 10,
        name: 'Corporate Welcome Kit',
        category: 'Corporate Kits',
        price: 1499,
        image: CorporateWelcomeKit,
        rating: 4.8,
        description: 'A customized corporate welcome kit designed to create a memorable first impression for employees.',
        customization: [
            {
                key: 'logo',
                type: 'file',
                label: 'Upload Company Logo'
            },
            selectField('kitContents', 'Choose Kit Contents', [
                'Notebook + Pen',
                'Notebook + Bottle + Pen',
                'Diary + Mug + Pen',
                'Complete Welcome Kit'
            ]),
            {
                key: 'quantity',
                type: 'number',
                label: 'Enter Quantity',
                min: 1
            }
        ]
    },

    // 11. Employee Appreciation Hamper
    {
        id: 11,
        name: 'Employee Appreciation Hamper',
        category: 'Corporate Gifts',
        price: 1199,
        image: EmployeeAppreciationHamper,
        rating: 4.8,
        description: 'A thoughtfully curated appreciation hamper to celebrate and recognize employee contributions.',
        customization: [
            {
                key: 'logo',
                type: 'file',
                label: 'Upload Company Logo'
            },
            selectField('packaging', 'Choose Packaging', ['Standard', 'Gift Box', 'Premium Packaging']),
            {
                key: 'quantity',
                type: 'number',
                label: 'Enter Quantity',
                min: 1
            }
        ]
    },

    // 12. Customized Desk Organizer
    {
        id: 12,
        name: 'Customized Desk Organizer',
        category: 'Office Accessories',
        price: 699,
        image: CustomizedDeskOrganizer,
        rating: 4.6,
        description: 'A practical desk organizer customized with a personal message and attractive packaging.',
        customization: [
            textField('messageCard', 'Message Card', 'Enter your message'),
            selectField('packaging', 'Choose Packaging', ['Standard', 'Gift Box', 'Premium'])
        ]
    },

    // 13. Handmade Festive Gift Box
    {
        id: 13,
        name: 'Handmade Festive Gift Box',
        category: 'Gift Hampers',
        price: 999,
        image: HandmadeFestiveGiftBox,
        rating: 4.8,
        description: 'A beautiful handmade festive gift box that can be personalized for special celebrations.',
        customization: [
            textField('name', 'Name', 'Enter your name'),
            {
                key: 'logo',
                type: 'file',
                label: 'Upload Logo',
                required: false
            },
            selectField('finish', 'Choose Finish', ['Matte', 'Glossy', 'Metallic', 'Traditional'])
        ]
    },

    // 14. Customized Cotton Pouch
    {
        id: 14,
        name: 'Customized Cotton Pouch',
        category: 'Accessories',
        price: 279,
        image: cottonPuch,
        rating: 4.5,
        description: 'A reusable cotton pouch personalized with your preferred theme and message card.',
        customization: [
            selectField('theme', 'Choose Theme', ['Floral', 'Traditional', 'Minimalist', 'Festive']),
            textField('messageCard', 'Message Card', 'Enter your message')
        ]
    },

    // 15. Eco-friendly Corporate Gift Set
    {
        id: 15,
        name: 'Eco-friendly Corporate Gift Set',
        category: 'Corporate Gifts',
        price: 1299,
        image: EcoFriendlyCorporateGift,
        rating: 4.7,
        description: 'An eco-friendly corporate gift set that can be customized with company branding and preferred colours.',
        customization: [
            {
                key: 'logo',
                type: 'file',
                label: 'Upload Company Logo',
                required: false
            },
            textField('text', 'Enter Text', 'Enter your preferred text', false),
            selectField('colour', 'Choose Colour', ['Natural', 'Green', 'Brown', 'Black', 'White'])
        ]
    }

];

export default products;