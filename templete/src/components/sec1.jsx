import React from 'react';
import Slider from '../assets/slider_1.jpg';

class Sec1 extends React.Component {
    render() {
        return (
            <div>

                <img src={Slider} alt="background" style={{ display: "block", width: "100%", height: "700px", backgroundPosition: "cover", zIndex: "-1", position: "absolute", top: "130px" }} />
                <div style={{ margin: "200px" }}>
                    <p>Spring / Summer Collection 2017</p>

                    <h1 style={{ fontWeight: "700", fontSize: "50px", lineHeight: "1" }}>Get up to 30% Off<br /> New Arrivals</h1>
                    <button style={{ background: "rgba(241, 4, 79, 1)", color: "rgba(255, 255, 255, 1)", width: "140px", margin: "10px", borderRadius: "15px", borderColor: "white", boxShadow: "2px 2px 10px black" }}><h3>SHOP NOW</h3></button>


                </div>
            </div>
        );
    }
}

export default Sec1;
