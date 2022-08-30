import React, {FC} from 'react';
import {IUser} from "../types/types";

interface IUserItemProps {
    user: IUser
}

const UserItem: FC<IUserItemProps> = ({user}) => {
    return (
        <div style={{padding: 15, border: '3px solid gray', margin: 10}}>
            {user.id}. {user.name} проживает в {user.address.city} - {user.address.street} - {user.address.zipcode}
        </div>
    );
};

export default UserItem;