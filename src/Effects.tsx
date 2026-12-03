import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    return <SourceStatus key={props.sourceId} sourceId={props.sourceId} />;
}

function SourceStatus(props: { sourceId: string }) {
    const { sourceId } = props;
    const [message, setMessage] = useState(-1);

    useEffect(() => {
        function handleMessage(payload: number) {
            setMessage(payload);
        }

        subscribe(sourceId, handleMessage);

        return () => unsubscribe(sourceId, handleMessage);
    }, [sourceId]);

    return (
        <div>
            {sourceId}: {message}
        </div>
    );
}
