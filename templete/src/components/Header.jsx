import React from 'react';

const Header = () => {
  return (
    <nav>
      <div
        style={{
          width: "100%",
          height: "40px",
          backgroundColor: "#282849ff",
          color:"rgba(220, 220, 216, 0.73)",
          display:"flex",
              justifyContent: "space-around",
        alignItems: "center"
          
        }}
      >
        <p>Free shipping on all u.s orders over $50</p>
        <div style={{display:"flex", gap:"25px"}}>
            <p>USD</p>
            <p>ENGLISH</p>
            <p>MY ACCOUNT</p>
        </div>
      </div>
      <div style={{width:"100%", height:"100px", backgroundColor:"rgba(255, 255, 255, 1)",position:"sticky",top:"0",zIndex:"1000"}}>
          <span >COLOSHOP</span>
      </div>
    </nav>
  );
};

export default Header;
