import {name, age} from "../App";

function Printname()
{
return(
  <>
  <name.Consumer>
    {
      (na)=>{
        return(
          <>
          <age.Consumer>
            {
              (ag)=>{
                return(
                  <>
                  <h1>{na}:{ag}</h1>
                  </>
                )
              }
            }
          </age.Consumer>
          </>
        )
      }
    }
  </name.Consumer>
  </>
)
}

export default Printname;