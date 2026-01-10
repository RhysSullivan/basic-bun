import Image from "next/image";
import styles from "./page.module.css";

const POKEMON_API = "https://pokeapi.co/api/v2/pokemon?limit=151";

type PokemonResult = {
  name: string;
  url: string;
};

type PokemonResponse = {
  results: PokemonResult[];
};

function getIdFromUrl(url: string): string {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1];
}

export default async function Home() {
  const res = await fetch(POKEMON_API, { next: { revalidate: 60 } });

  if (!res.ok) {
    throw new Error("Failed to load Pokémon");
  }

  const data = (await res.json()) as PokemonResponse;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.title}>Pokédex (Kanto)</h1>
        <p className={styles.description}>
          Showing the first 151 Pokémon from the public PokeAPI.
        </p>
        <div className={styles.grid}>
          {data.results.map((pokemon) => {
            const id = getIdFromUrl(pokemon.url);
            const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

            return (
              <article key={pokemon.name} className={styles.card}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={imageUrl}
                    alt={pokemon.name}
                    fill
                    sizes="(max-width: 600px) 40vw, 150px"
                    priority={Number(id) <= 9}
                  />
                </div>
                <div className={styles.info}>
                  <span className={styles.id}>#{id.padStart(3, "0")}</span>
                  <h2 className={styles.name}>
                    {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
                  </h2>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}

