import { FitnessCenterRounded, TimelapseRounded } from '@mui/icons-material'
import React from 'react'
import styled from 'styled-components'

const Card = styled.div`
    flex: 1;
    min-width: 250px;
    max-widtyh: 400px;
    padding: 16px 18px;
    border: 1px solid ${({theme}) => theme.text_primary + 20};
    border-radius: 14px;
    display: flex;
    gap: 6px;
    box-shadow: 1px 6px 20px 0px ${({theme}) => theme.primary + 15};
    flex-direction: column;
    @media (max-width: 600px) {
        paddng: 12px 14px
    }
`;

const Category = styled.div`
    width: fit-contenbt;
    font-size-14px;
    color: ${({theme}) => theme.primary}
    font-weight: 500;
    background: ${({theme}) => theme.primary + 20}
    padding: 4px 10px;
    border-radius: 8px
`;

const Name = styled.div`
    font-size: 20px;
    color: ${({theme}) => theme.text_primary}
    font-weight: 600
`;

const Sets = styled.div`
    font-size: 15px;
    color: ${({theme}) => theme.text_secondary}
    font-weight: 500;
    display: flex;
    gap: 6px
`;

const Flex = styled.div`
    display: flex;
    gap: 16px
`;

const Details = styled.div`
    font-size: 15px;
    color: ${({theme}) => theme.text_primary}
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 6px
`;

const Workoutcard = () => {
  return (
    <Card>
        <Category>#Legs</Category>
        <Name>Back Squats</Name>
        <Sets>Count: 5sets X 10reps</Sets>
        <Flex>
            <Details>
                <FitnessCenterRounded sx={{fontSize: "20px"}} />
                30kg
            </Details>
            <Details>
                <TimelapseRounded sx={{fontSize: "20px"}} />
                30kg
            </Details>
        </Flex>
    </Card>
  )
}

export default Workoutcard