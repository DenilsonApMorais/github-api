import { useState } from 'react';
import github from '../assets/github.png'
import {Input} from '../components/Input'
import { ItemRepo, type RepoType } from '../components/ItemRepo';
import {Container} from './styles';
import { Button } from '../components/button';
import { api } from '../services/api';
function App() {
  const [currentRepo,setCurrentRepo] = useState('');
  const [repos,setRepos] = useState<RepoType[]>([]);

  const handleSearchRepo = async () => {
    const {data} = await api.get(`repos/${currentRepo}`)
    console.log(data)
    if(data.id){

      const isExist  = repos.find(repo => repo.id === data.id)

      if(!isExist){
        setRepos(prev => [...prev, data]);
        setCurrentRepo('')
        return 
      }
       
    }
    alert('Repositório não encontrado!')
}
const removeRepo = (id: number) => {
  setRepos(prev => prev.filter(repo => repo.id !== id));
};


  return (
    <Container>
      <div>
      <img src={github} width={72} height={72}/>
      </div>
      <Input 
        value={currentRepo}
        onChange={(e) => setCurrentRepo(e.target.value)}
      />
      <Button 
        onClick={handleSearchRepo}
      />
      {
        repos.map(repo => 
          <ItemRepo 
            key={repo.id} 
            repo={repo} 
            removeRepo={removeRepo}
          />
        )

      }
    </Container>
  )
}

export default App
