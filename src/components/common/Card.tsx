import React from "react";

interface CardProps {
    text : String,
    title : String
}

const Card: React.FC<CardProps> = ({text,title}) => {

    return (
        <div className="col-xs-12 col-sm-6 col-md-3">
        <div className="card">
            <div className="card-body">
                <p className="card-text">{text}</p>
                <h4 className="card-title">{title}</h4>
            </div>
        </div>
    </div>
    )
}

export default Card;
