import React, { useCallback, useRef, useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';

export default function YouTubeScreen() {
    const playerRef = useRef(null);
    const [playing, setPlaying] = useState(false);

    const onStateChange = useCallback((state: string) => {
        if (state === "ended") {
            setPlaying(false);
            console.log("Video has finished playing!");
        }
    }, []);

    return (
        <View style={styles.container}>
            <YoutubePlayer
                height={250}
                width={'100%'}
                play={playing}
                videoId={"ZZyBG6UsvoQ"}
                onChangeState={onStateChange}
            />

            <Button
                title={playing ? "Pause" : "Play"}
                onPress={() => setPlaying((prev) => !prev)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
