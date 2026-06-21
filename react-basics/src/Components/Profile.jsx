import React from 'react'

const Profile = () => {
  const Name ="Sahil Maner";
  const Email = "sahilmaner2911@gmail.com";
  const Followers ="50";

    return (
    <div>
        <div 
        style ={{
            display:"flex", 
            flexDirection:"column",
            border:"1px solid black",
            bordercolor:"black",
            padding:4,
            gap:1,
            }}>

            <h6 style={{ padding: 0, margin: 0 }}>
                NAME: {Name}
            </h6>
            <p>EMAIL :{Email}</p>
            <article>FOLLOWERS: {Followers}</article>
        </div>
    </div>
    );
}

export default Profile