import { ItemContainer } from "./styles"

export type RepoType = {
    id: number;
    name: string;
    full_name: string;
    html_url: string;
}
export type ItemRepoProps = {
    repo: RepoType;
    removeRepo: (id: number) => void;
}

export const ItemRepo = ({ repo, removeRepo }: ItemRepoProps) => {

    const handleRemove = () => {
        removeRepo(repo.id);
    };

    return (
        <ItemContainer>
            <h3>{repo.name}</h3>
            <p>{repo.full_name}</p>
            <a href={repo.html_url} target="_blank">Ver repositório</a>
            <br/>
            <a href="#" className="remover" onClick={handleRemove}>
                Remover
            </a>
            <hr />
        </ItemContainer>
    );
};
