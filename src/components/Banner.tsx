import { Carousel, CarouselCaption } from "react-bootstrap"

export default function Banner() {
  return(
      <div className="banner-full">
        <Carousel interval={400} indicators controls fade>
          <Carousel.Item>
            <img
              className="d-block w-100 banner-img"
              src="https://i.pinimg.com/originals/d9/4c/21/d94c21100ad29bf89b52815c7e361388.jpg"
              alt="First slide"
              />
              <Carousel.Caption>
                <h3>Hot Deals</h3>
                <p>Save big on popular gadgets</p>
              </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100 banner-img"
              src="https://tambroker.ru/wp-content/uploads/2023/03/handmade-soap-on-wooden-background-2048x1365.jpg"
              alt="Second slide"
              />
              <Carousel.Caption>
                <h3>Hot Deals</h3>
                <p>Save big on popular gadgets</p>
              </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100 banner-img"
              src="https://i.pinimg.com/originals/e0/1b/f4/e01bf4bef38646013ff5c1799bc942f1.jpg"
              alt="Third slide"
              />
              <Carousel.Caption>
                <h3>Hot Deals</h3>
                <p>Save big on popular gadgets</p>
              </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </div>
  )
}