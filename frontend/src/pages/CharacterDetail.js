import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/client';

const CharacterDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const run = async () => {
      try {
        const response = await api.get(`/character/${id}`);
        setCharacter(response.data);
      } catch (error) {
        setMessage(error.response?.data?.error || 'Could not load character');
      }
    };
    run();
  }, [id]);

  const handleDelete = async () => {
    try {
      await api.delete(`/character/${id}`);
      navigate('/characters');
    } catch (error) {
      setMessage(error.response?.data?.error || 'Delete failed');
    }
  };

  if (!character) return <p>{message || 'Loading...'}</p>;

  return (
    <section>
      <h2>{character.name}</h2>
      <p>Race: {character.race}</p>
      <p>Class: {character.characterClass}</p>
      <p>Level: {character.level}</p>
      <p>Background: {character.background}</p>
      <button onClick={handleDelete}>Delete Character</button>
      {message && <p>{message}</p>}
    </section>
  );
};

export default CharacterDetail;
