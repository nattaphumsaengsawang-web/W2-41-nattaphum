
import { View, Text, Image, TouchableOpacity } from "react-native"
import { FontAwesome6 } from "@expo/vector-icons"
import { useState } from "react"

type PostProps = {
  username: string,
  caption: string,
  image?: string,
  profile?: string,
}
export default function Post({ username, caption, image, profile }: PostProps) {
  const [like, setLike] = useState(0)
  const [comment, setComment] = useState(0)
  const [share, setShare] = useState(0)
  return (
    <View style={{ backgroundColor: "lightgreen", borderRadius: 10, padding: 15, marginHorizontal: 20, }}>
      <View style={{ flexDirection: 'row' }}>
        <Image source={{ uri: profile }} style={{ width: 30, height: 30, borderRadius: 20 }} />
        <Text style={{ fontSize: 24, fontWeight: 700, marginLeft: 10 }}>{username}</Text>
      </View>
      
      <Text style={{ marginBottom: 5, fontSize: 17}}>{caption}</Text>

      {
        image && <Image source={{ uri: image }} style={{ width: "100%", height: 500 }} />
      }
      <View style={{ flexDirection: 'row', gap: 5, marginTop: 5 }}>
        <TouchableOpacity onPress={() => setLike(like + 1)}>
          <FontAwesome6 name="heart" size={22} color="red" />
          <Text>{like}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setComment(comment + 1)}>
          <FontAwesome6 name="comment" size={22} />
          <Text>{comment}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setShare(share + 1)}>
          <FontAwesome6 name="paper-plane" size={22} />
          <Text>{share}</Text>
        </TouchableOpacity>

      </View>



    </View>
  )
}