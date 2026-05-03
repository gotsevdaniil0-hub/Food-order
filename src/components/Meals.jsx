import MealItem from "./MealItem"
import useHttp from "../hooks/useHttp"
import Error from "./Error"
const requestConfig={}

export default function Meals()
{
  const {
    data:meals, 
    isLoading, 
    error} = useHttp("http://localhost:3000/meals", requestConfig,[])

    console.log(meals)
    if (isLoading){
      return <p className="center">Fetching data</p>
    }
    if (error){
      return  <Error
        title="Failed to fetch meals"
        message={error}/>
    }
    return(
        <ul id="meals">
        {meals.map(meal => {
          return( 
            <MealItem key ={meal.id} meal={meal}/>
          )})}
      </ul>
    )
}