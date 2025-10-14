import img1 from '../assets/facebook-round-svgrepo-com (3).svg';
export default function Praroz()
{
   const main={
      display:"flex",
   }
return(
<>
  <div>
   <img src={img1}></img>
   <div>
    <div>
     <div>
<ul>
   <li><a href="#">HOME</a></li>
   <li><a href="#">ABOUT</a></li>
   <li><a href="#">SERVISE</a></li>
   <li><a href="#">DESIGN</a></li>
   <li><a href="#">CONTACT</a></li>
</ul>
<div>
   <input type="text" placeholder="type to search"></input>
   <button>Search</button>

</div>
     </div>
    </div>
   </div> 

   <div>
     <div>
      <p>Web Design &</p>
     <p>Development</p>
     <p>Course</p>
     <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ad repellendus debitis magni nihil ut modi vel corporis, illo voluptates accusantium nobis libero maxime animi maiores rem quibusdam. Ex, veritatis tempore</p>
     <button>JOIN US</button>
     </div>
     <div>
      <form>
         <button>Login Here</button>
           <input type="text" placeholder="Enter Email Here"></input>
             <input type="text" placeholder="Enter Password Here"></input>
             <button>Login</button>
             <p>Don't have an account?</p>
             <p><a href="#">Sign in</a></p>
             <p>here</p>
             <p>Login with here</p>
             <div>
               {/* <div><img src="/home/uki-dsa-02/Downloads/face"></img></div> */}
             </div>
      </form>
     </div>
   </div> 
   

  </div>           
                
</>
)
}