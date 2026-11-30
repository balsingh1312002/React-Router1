import { useParams } from 'react-router-dom';
const Welcome = () => {
    const { userName } = useParams();
    console.log(userName);
  return (
    <h1>Welcome  {userName}</h1>
  )
}

export default Welcome