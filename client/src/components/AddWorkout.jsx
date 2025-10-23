import { useState } from 'react';
import TextInput from './TextInput'
import styled from 'styled-components'
import Button from './Button';

const Card = styled.div`
    flex: 1;
    min-width: 200px;
    padding: 24px;
    border: 1px solid ${({theme}) => theme.text_primary + 20};
    border-radius: 14px;
    display: flex;
    gap: 6px;
    box-shadow: 1px 6px 20px 0px ${({theme}) => theme.primary + 15};
    flex-direction: column;
    @media (max-width: 600px) {
        paddng: 16px
    }
`;

const Title = styled.div`
    font-weight: 600;
    font-size: 32px;
    color: ${({theme}) => theme.text_primary};
    @media (max-width: 600px) {
        font-size: 14px
    }
`;

const AddWorkout = ({workout, setWorkout}) => {
  return (
    <Card>
        <Title>Add New Workout</Title>
        <TextInput
            label="Workout"
            textArea
            rows={10}
            value={workout}
            handelChange={(e) => setWorkout(e.target)}
            placeholder={`Enter in this format:
                #Category
                -Workout Name
                -Sets
                -Reps
                -Weight
                -Duration`}
        />
        <Button text="Add Workout" small/>
    </Card>
  )
}

export default AddWorkout