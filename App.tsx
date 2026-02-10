import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Post from './components/Post';
import postData from "./ post-data.json"

export default function App() {
  return (
    <SafeAreaView style={{gap:10,padding:20}}>
      
      <FlatList
        data={postData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => 
          <Post
            profile={item.profile}
            username={item.username}
            caption={item.caption}
            image={item.image}
            
          />
        }
        contentContainerStyle={{gap:10}}
      />

    </SafeAreaView> 
  );
}         