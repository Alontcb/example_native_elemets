import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,Button,Alert,Modal,Switch ,TextInput,TouchableHighlight,TouchableOpacity,ScrollView,FlatList} from 'react-native';
import { Checkbox } from 'expo-checkbox';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function App() {
  const [visible,setVisable] = useState(false)
  const [isEnabled,setIsEnable] = useState(false)
  const [number,setNumber] = useState(0)
  const [date, setDate] = useState(new Date());
  const [mode, setMode] = useState('date');
  const [show,setShow] = useState(false)

  const numbers = Array.from({ length: 100 }, (_, i) => i + 1);
  const toggleSwitch= ()=>{
    setIsEnable(!isEnabled)
  }
  const onChangeNumber=(num)=>{
    setNumber(num)
  }
    const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShow(false);
    setDate(currentDate);
  };
  return (
    
    <View style={styles.container}>
        <ScrollView style={{
          flex:1,
          marginTop:50
        }}>
        <Text style={styles.headerText}>ברוכים הבאים</Text>
        
      <Modal
          animationType="slide"
          transparent={true}
          visible={visible}

          onRequestClose={() => {
            Alert.alert('Modal has been closed.');
            setModalVisible(!visible);
          }}>
            <View style={styles.modalView}>

            <Text>
              Hello world
            </Text>
            <Button
            title='Close'
            onPress={()=>{
              setVisable(false)
            }}
            />
            </View>
          </Modal> 
          <Button
                  title='Press to show modal'
                  onPress={()=>{
                    setVisable(!visible)
                  }}
                  />
                     <Switch
          trackColor={{false: '#767577', true: '#81b0ff'}}
          thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleSwitch}
          value={isEnabled}
        />
          <TextInput
          style={styles.input}
          onChangeText={onChangeNumber}
          value={number}
          placeholder="useless placeholder"
          keyboardType="numeric"
        />
        <TouchableOpacity
          activeOpacity={0.6}
          underlayColor="#DDDDDD"
        >
          <Text>
            Press
          </Text>
        </TouchableOpacity>
        <Button
        title='Alert 1'
        onPress={()=>Alert.alert("Hello","world")}
        />
        <Button
        title='Alert 2'
                onPress={()=>Alert.alert("Hello","world",[
                  {
                    text:'OK'
                  },
                  {
                    text:"No"
                  }
                ])}
        />
        <Button
        title='Alert 3'
         onPress={()=>Alert.alert("Hello","world",[
                  {
                    text:'OK'
                  },
                  {
                    text:"No",
                    onPress:()=>Alert.alert("Are You Sure?")
                  }
                ])}
        />
       <Checkbox style={styles.checkbox} value={show} onValueChange={()=>setShow(!show)} />
        <Text style={styles.paragraph}>Normal checkbox</Text>
        {
          show&&<DateTimePicker
         testID="dateTimePicker"
          value={date}
          mode={mode}
          is24Hour={true}
          onChange={onChange}
        />
        }
        
        <View>
          <Text>
            {date.toLocaleDateString()}
          </Text>
        </View>
        <View style={{
          height:100,
          
        }}>

                <FlatList
                data={numbers}
                nestedScrollEnabled={true} // <--- Add this for Android support
                keyExtractor={(item, index) => index.toString()} // <--- Fix the key
                renderItem={({item})=>{
                  
                  return(<View>
                     <TouchableOpacity
                      >
                  <Text>
                    {item}
                  </Text>
         </TouchableOpacity>         
                </View>)}}  
                  />
          </View>
        
      <StatusBar style="dark" />
      <Text>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          
        </Text>
          </ScrollView>
      </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA', // אפור בהיר מאוד המאפיין את גוגל
    alignItems: 'center',
    justifyContent: 'center',
    padding:20
    
  },
  content: {
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 40,
    fontWeight: '700', // משקל כבד לכותרות
    color: '#202124', // הצבע הכהה המדויק של Google Text
    marginBottom: 12,
    letterSpacing: -0.5, // ריווח אותיות מעט צפוף למראה מודרני
  },
  bodyText: {
    fontSize: 16,
    color: '#5F6368', // אפור רך יותר לטקסט משני
    textAlign: 'center',
    lineHeight: 24, // ריווח שורות המקל על הקריאה
  },
  boldText: {
    color: '#1A73E8', // כחול גוגל טיפוסי להדגשות
    fontWeight: '600',
  },
    modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});