import HandCraftedAbout from '../assets/Images/HandCraftedAbout.avif'
import aboutpage3 from '../assets/Images/aboutpage3.avif'

import HandmadeProductCollection from '../assets/Images/HandmadeProductCollection.avif'

function About() {
    return (
        <section className="container-fluid  py-5 about-page">

            {/* Section 1: About Introduction */}
            <div className="row align-item-center g-4 mb-5">

                <div className="col-md-4">
                    <h1>About Us</h1>

                </div>

                <div className="col-md-8">
                    <p>
                        Welcome to Handmade Gifts, Where Creativity Meets
                        Thoughtful Gifting!
                    </p>

                    <p>
                        At Handmade Gifts, we believe that every gift tells
                        a story. A handmade product is more than just an item;
                        it represents creativity, passion, effort and love.
                    </p>

                    <p>
                        Our platform brings together beautiful handmade
                        products and customized gifting solutions for
                        individuals, families, businesses and special occasions.
                    </p>
                </div>

            </div>


            {/* Section 2: Wide Banner Image */}
            <div className=" mb-5">
                <img
                    src={HandmadeProductCollection}
                    alt="Handcrafted products"
                    className=" w-100 h-80 rounded-3 about-banner "
                />

            </div>


            {/* Section 3: Our Story */}
            <div className="row align-items-center g-4 ">

                <div className="col-md-6">
                    <img
                        src={aboutpage3}
                        alt="Handmade crafting"
                        className="img-fluid rounded-3 about-story-img"
                    />
                </div>

                <div className="col-md-6">
                    <h2>Our Story</h2>

                    <p>
                        Every beautiful creation begins with an idea.
                    </p>

                    <p>
                        Handmade Gifts was created with a simple vision:
                        to make unique, creative and personalized gifts
                        accessible to everyone.
                    </p>

                    <p>
                        We believe that handmade products have a special
                        charm that mass-produced products often cannot
                        capture. Every design, detail and finishing touch
                        adds personality to a gift.
                    </p>

                    <p>
                        Our collection celebrates creativity, traditional
                        craftsmanship and modern gifting preferences.
                    </p>

                    <p>
                        Our mission is to make gifting more meaningful by bringing creativity,uniqueness and thoughtful design into every product.
                        We aim to provide a collection of handmade products and personalized gifting solutions that make every occassion special.
                    </p>
                </div>
                <div  className="row align-item-center conatiner py-5 text-center mx-auto col-lg-8 mb-4">
                    <p className='text-center'>
                        <h3> What We Offer</h3>
                        At Handmade Gifts, we bring together a divirse collection of products designed to suit different tastes and occassions.

                        Beautiful decorative pieces taht add charm and personalityto your space.

                        Creative accessories that reflect individually and style.

                        Customized gifts that make memories more special.

                        Crative nortebook, pens and stationary items for every day use.

                        Thoughtfully created gift hampers for celebrations and special occassions.

                        Customized gift packages for employees, clients and buisness events.
                    </p>
                    
                </div>
                <div className='row align-item-center container py-5 text-center mx-auto col-lg-8 mb-4'>
                    
                    <p className='text-center'> 
                        <h3> Why Choose Handmade Gifts</h3>
                        We believe that a thoughtfulgift is more than just a product. It is a way to express emotions appreciations and happiness.


                        Discover creative products that bring something different to every occassion.

                        Discover creative products that bring something different to every occassion.

                        Add a personal touch to gifts and make them mmore memorable.

                        Find suitable gift ideas for birthdaya,festivels .celebarations and corporate events.


                        Explore products selected around creativity,style,and meaningful gifting.
                        We aslo offer gifting ideas for buisness looking to make their professional realtionship more meaningful.

                        We believe that a thoughtful corporate gift can express appreciations and create a positive impression.
                    </p>
                </div>

            </div>

        </section>
    )
}

export default About