import { useState } from "react";
import ReactSpeedometer from "react-d3-speedometer";
import "./App.css";



function App() {


const [height,setHeight] = useState("")

const [weight,setWeight] = useState("")

const [BMI,setBMI] = useState(10)

const [content,setContent] = useState("")

const [color,setColor] = useState("black")

const [borderColor,setBorderColor] = useState("black")


const [isHeight,setIsHeight] = useState(true)
const [isWeight,setIsWeight] = useState(true)

const validate = (e) => {

  e.preventDefault();

  const name = e.target.name

  const value = e.target.value
  
  if(!!value.match(/^[0-9]*$/)){

    if(name=='height'){

      setHeight(value)
      setIsHeight(true)
    }
    if(name=='weight'){

      setWeight(value)
      setIsWeight(true)
      
    }
  }
  else{

    if(name=='height'){

      setHeight(value)
      setIsHeight(false)
    }
    if(name=='weight'){

      setWeight(value)
      setIsWeight(false)
    }
    
  }

  console.log(name,value);

  
  
}

const calculate=()=>{

  if(height == "" || weight == ""){

    alert('Please fill all the fields')
  }
  else{

    const height_m = parseFloat(height/100)

    const BMI_value = parseFloat(weight)/(height_m**2)

    setBMI(BMI_value.toFixed(2))
    console.log(BMI_value);

    
    
    if(BMI_value<18){

      setColor('#91bfffff')
      setContent('UnderWeight')
      setBorderColor('#91bfffff')
    }
    else if(BMI_value>=18 && BMI_value<25){

      setColor('#00d600ff')
      setContent('Normal')
      setBorderColor('#00d600ff')
    }
    else if(BMI_value>=25 && BMI_value<30){

      setColor('#e1e500ff')
      setContent('OverWeight')
      setBorderColor('#e1e500ff')
    }
    else if(BMI_value>=30 && BMI_value<40){

      setColor('#ff932eff')
      setContent('Obese')
      setBorderColor('#ff932eff')
    }
    else{

      setColor('#ff3737ff')
      setContent('Morbidly Obese')
      setBorderColor('#ff3737ff')
    }

    
  }

}

  const reset=()=>{

    setHeight("")
    setWeight("")
    setBMI(10)
    setContent("")
    setBorderColor('black')
    setIsHeight(true)
    setIsWeight(true)
  }

  

  return (
    <>
      <div className="row mt-5">
        
        <div className="col-md-1"></div>

        <div className="col-md-4">

            <div className="box shadow d-flex justify-content-center align-items-center flex-column">
              <h3 className="mb-5" style={{color:'white',textShadow:'0 1px 4px black'}}>BODY MASS INDEX FINDER</h3>
  
              <p style={{color:'white'}}>Age :</p>   
              <input type="number" className="form-control"
                style={{borderColor:borderColor,borderWidth:'3px'}}
              />
  
              <p style={{color:'white',marginTop:'20px'}}>Height (in cm) :</p> 
              <input type="text" className="form-control"
                name="height"
                onChange={(e)=>validate(e)}
                value={height}
                style={{borderColor:borderColor,borderWidth:'3px'}}
              />

              {!isHeight && <p style={{color:'red'}}>invalid input</p>}
  
              <p style={{color:'white',marginTop:'20px'}}>Weight (in kg) :</p> 
              <input type="text" className="form-control"
                name="weight"
                onChange={(e)=>validate(e)}
                value={weight}
                style={{borderColor:borderColor,borderWidth:"3px"}}
              />

              {!isWeight && <p style={{color:'red'}}>invalid input</p>}
  
                <div className="buttons mt-5">
  
                  <button type="button" className="btn btn-outline-light" onClick={calculate}>FIND</button>
    
                  <button type="button" className="btn btn-outline-danger ms-5" onClick={reset}>RESET</button>
  
                </div>

            </div>

        </div>

        <div className="col-md-2"></div>

        

        <div className="col-md-4">

          <div className="meter d-flex justify-content-center align-items-center">
            <ReactSpeedometer
              minValue={10}
              maxValue={50}
              value={BMI}
              valueFormat={".2f"}
              customSegmentStops={[10, 18, 25, 30, 40, 50]}
              segmentColors={[
                "#91bfffff",
                "#00d600ff",
                "#e1e500ff",
                "#ff932eff",
                "#ff3737ff",
              ]}
              currentValueText={"BMI: ${value}"}
              textColor={"black"}
              customSegmentLabels={[
                {
                  text: "Underweight",
                  fontSize: "12px",
                  position: "inside",
                  color: "black",
                },
                {
                  text: "Normal",
                  fontSize: "12px",
                  position: "inside",
                  color: "black",
                },
                {
                  text: "Overweight",
                  fontSize: "12px",
                  position: "inside",
                  color: "black",
                },
                {
                  text: "Obese",
                  fontSize: "12px",
                  position: "inside",
                  color: "black",
                },
                {
                  text: "Morbidly Obese",
                  fontSize: "12px",
                  position: "inside",
                  color: "black",
                },
              ]}
              width={500}
              ringWidth={80}
              segments={5}
              needleHeightRatio={0.7}
              needleColor="#ff00aeff"
            />
          </div>

                <div className="ans" style={{marginTop:"100px"}}>
                  
                  <h1 style={{textAlign:"center",color:color,textShadow:'0 1px 4px black'}}>{content}</h1>
                  
                  </div>

          

            </div>

          </div>

        <div className="col-md-1"></div>


      
    </>
  );
}

export default App;
