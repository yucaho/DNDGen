import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';

const CharacterList = () => {
  const [characters, setCharacters] = useState([]);
  const [message, setMessage] = useState('');

  const loadCharacters = async () => {
    try {
      const response = await api.get('/character');
      setCharacters(response.data);
    } catch (error) {
      setMessage(error.response?.data?.error || 'Could not load characters');
    }
  };

  useEffect(() => {
    loadCharacters();
  }, []);

  return (
    <section>
      <h2>Character List</h2>
      {message && <p>{message}</p>}
      <ul>
        {characters.map((character) => (
          <li key={character._id}>
            <Link to={`/characters/${character._id}`}>{character.name} ({character.race} {character.characterClass})</Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CharacterList;
