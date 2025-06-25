import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { ChevronDown, ChevronLeft } from 'lucide-react-native';
import ProfileCarousel from '@/components/ProfileCarousel';
import { LinearGradient } from 'expo-linear-gradient';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function StylistDetailScreen() {
  const { id, data } = useLocalSearchParams();
  const [isExpanded, setIsExpanded] = useState(false);

  let stylist;
  try {
    stylist = data ? JSON.parse(data as string) : null;
  } catch (error) {
    stylist = null;
  }

  if (!stylist) {
    return (
      <SafeAreaView className="flex-1 bg-[#1A1A1A]">
        <View className="flex-1 justify-center items-center">
          <Text className="text-white text-lg">Stylist not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleScheduleSession = () => {
    router.push(
      `/calendar/${id}?data=${encodeURIComponent(JSON.stringify(stylist))}`
    );
  };

  const slides = [
    {
      id: '1',
      image:
        'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/MegaGengar.jpg',
      title: 'Gengar',
    },
    {
      id: '2',
      image:
        'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/Lugia.jpg',
      title: 'Lugia',
    },
    {
      id: '3',
      image:
        'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/MegeLucario.jpg',
      title: 'Mega Lucario',
    },
    {
      id: '4',
      image:
        'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/zacian.jpg',
      title: 'Zacian',
    },
    {
      id: '5',
      image:
        'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/MegaCharizard.jpg',
      title: 'Mega Charizard',
    },
    {
      id: '6',
      image:
        'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/zacianAndZamazenta.jpg',
      title: 'Zacian and Zamazenta',
    },
    {
      id: '7',
      image:
        'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/Lucario.jpg',
      title: 'Lucario',
    },
    {
      id: '8',
      image:
        'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/Charizard.jpg',
      title: 'Charizard',
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#1A1A1A]">
      <ScrollView
        className="flex-1 pt-4"
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute top-8 left-6 w-10 h-10 rounded-full bg-black/30 flex items-center justify-center z-10"
        >
          <ChevronLeft size={24} color="#FFFFFF" />
        </TouchableOpacity>
        {/* <LinearGradient
          className="pt-20"
          colors={['#293236', '#9CD1E6']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={{ height: screenHeight * 0.6, justifyContent: 'center' }}
        > */}
        <View style={{ height: screenHeight * 0.5, justifyContent: 'center' }}>
          <ProfileCarousel slides={slides} />
        </View>
        {/* </LinearGradient> */}

        <View className="px-6 pt-8 pb-24">
          <Text className="text-4xl tracking-widest text-white mb-6 font-ThunderBold">
            {stylist.name}
          </Text>

          <View className="flex-row justify-between mb-8">
            <View className="flex-1">
              <Text className="text-xs text-[#666666] font-medium uppercase tracking-wider mb-2">
                PRICE
              </Text>
              <Text className="text-2xl text-white font-bold">
                {stylist.price}$
              </Text>
            </View>

            <View className="flex-1">
              <Text className="text-xs text-[#666666] font-medium uppercase tracking-wider mb-2">
                SESSIONS
              </Text>
              <Text className="text-2xl text-white font-bold">
                {stylist.sessions}
              </Text>
            </View>

            <View className="flex-1">
              <Text className="text-xs text-[#666666] font-medium uppercase tracking-wider mb-2">
                RATING
              </Text>
              <Text className="text-2xl text-white font-bold">
                {stylist.rating}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            className="flex-row items-center justify-center py-4 mb-6"
            onPress={() => setIsExpanded(!isExpanded)}
          >
            <Text className="text-lg text-white font-medium mr-2">
              Learn more
            </Text>
            <ChevronDown
              size={20}
              color="#FFFFFF"
              className={`transition-transform ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </TouchableOpacity>

          {isExpanded && (
            <View className="mb-8">
              <Text className="text-lg text-[#CCCCCC] font-normal leading-6">
                Let me unveil your style potential as your personal stylist.
                Embrace the captivating world of fashion and beauty, and let it
                become a platform for showcasing your authentic self.
              </Text>
            </View>
          )}

          <TouchableOpacity
            className="bg-white rounded-[25px] py-4 items-center mt-4"
            onPress={handleScheduleSession}
          >
            <Text className="text-[#1A1A1A] text-lg font-medium">
              Schedule session
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Image,
//   Dimensions,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { router, useLocalSearchParams } from 'expo-router';
// import { ChevronDown, ChevronLeft } from 'lucide-react-native';
// import ProfileCarousel from '@/components/ProfileCarousel';
// import { LinearGradient } from 'expo-linear-gradient';

// const { width: screenWidth } = Dimensions.get('window');

// export default function StylistDetailScreen() {
//   const { id, data } = useLocalSearchParams();
//   const [isExpanded, setIsExpanded] = useState(false);

//   let stylist;
//   try {
//     stylist = data ? JSON.parse(data as string) : null;
//   } catch (error) {
//     stylist = null;
//   }

//   if (!stylist) {
//     return (
//       <SafeAreaView style={styles.container}>
//         <View style={styles.content}>
//           <Text style={styles.errorText}>Stylist not found</Text>
//         </View>
//       </SafeAreaView>
//     );
//   }

//   const handleScheduleSession = () => {
//     router.push(
//       `/calendar/${id}?data=${encodeURIComponent(JSON.stringify(stylist))}`
//     );
//   };

//   const slides = [
//     {
//       id: '1',
//       image:
//         'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/MegaGengar.jpg',
//       title: 'Gengar',
//     },
//     {
//       id: '2',
//       image:
//         'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/Lugia.jpg',
//       title: 'Lugia',
//     },
//     {
//       id: '3',
//       image:
//         'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/MegeLucario.jpg',
//       title: 'Mega Lucario',
//     },
//     {
//       id: '4',
//       image:
//         'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/zacian.jpg',
//       title: 'Zacian',
//     },
//     {
//       id: '5',
//       image:
//         'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/MegaCharizard.jpg',
//       title: 'Mega Charizard',
//     },
//     {
//       id: '6',
//       image:
//         'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/zacianAndZamazenta.jpg',
//       title: 'Zacian and Zamazenta',
//     },
//     {
//       id: '7',
//       image:
//         'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/Lucario.jpg',
//       title: 'Lucario',
//     },
//     {
//       id: '8',
//       image:
//         'https://raw.githubusercontent.com/siddnlw/codepen-assets/refs/heads/main/img/Charizard.jpg',
//       title: 'Charizard',
//     },
//   ];

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView
//         style={styles.scrollView}
//         showsVerticalScrollIndicator={false}
//       >
//         <LinearGradient
//           colors={['#293236', '#2A7B9B']}
//           start={{ x: 0.5, y: 1 }}
//           end={{ x: 0.5, y: 0 }}
//           style={{ flex: 1, width: '90%', alignSelf: 'center' }}
//         >
//           <View style={styles.header}>
//             <TouchableOpacity
//               onPress={() => router.back()}
//               style={styles.backButton}
//             >
//               <ChevronLeft size={24} color="#FFFFFF" />
//             </TouchableOpacity>
//           </View>

//           <View className="flex-1 w-[90%] mx-auto">
//             <ProfileCarousel slides={slides} />
//           </View>
//         </LinearGradient>

//         <View style={styles.content}>
//           <Text style={styles.stylistName} className="font-ThunderSemiBold">
//             {stylist.name}
//           </Text>

//           <View style={styles.statsContainer}>
//             <View style={styles.stat}>
//               <Text style={styles.statLabel}>PRICE</Text>
//               <Text style={styles.statValue}>{stylist.price}$</Text>
//             </View>

//             <View style={styles.stat}>
//               <Text style={styles.statLabel}>SESSIONS</Text>
//               <Text style={styles.statValue}>{stylist.sessions}</Text>
//             </View>

//             <View style={styles.stat}>
//               <Text style={styles.statLabel}>RATING</Text>
//               <Text style={styles.statValue}>{stylist.rating}</Text>
//             </View>
//           </View>

//           <TouchableOpacity
//             style={styles.learnMoreButton}
//             onPress={() => setIsExpanded(!isExpanded)}
//           >
//             <Text style={styles.learnMoreText}>Learn more</Text>
//             <ChevronDown
//               size={20}
//               color="#FFFFFF"
//               style={[styles.chevron, isExpanded && styles.chevronRotated]}
//             />
//           </TouchableOpacity>

//           {isExpanded && (
//             <View style={styles.expandedContent}>
//               <Text style={styles.description}>
//                 Let me unveil your style potential as your personal stylist.
//                 Embrace the captivating world of fashion and beauty, and let it
//                 become a platform for showcasing your authentic self.
//               </Text>
//             </View>
//           )}

//           <TouchableOpacity
//             style={styles.scheduleButton}
//             onPress={handleScheduleSession}
//           >
//             <Text style={styles.scheduleButtonText}>Schedule session</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#1A1A1A',
//   },
//   header: {
//     position: 'absolute',
//     top: 50,
//     left: 24,
//     zIndex: 10,
//   },
//   backButton: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: 'rgba(0, 0, 0, 0.3)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   scrollView: {
//     flex: 1,
//   },
//   imageCarousel: {
//     height: 400,
//     position: 'relative',
//   },
//   carouselScroll: {
//     flex: 1,
//   },
//   carouselImage: {
//     width: screenWidth,
//     height: 400,
//   },
//   pagination: {
//     position: 'absolute',
//     bottom: 20,
//     left: 0,
//     right: 0,
//     flexDirection: 'row',
//     justifyContent: 'center',
//     gap: 8,
//   },
//   paginationDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: 'rgba(255, 255, 255, 0.3)',
//   },
//   activeDot: {
//     backgroundColor: '#FFFFFF',
//   },
//   content: {
//     flex: 1,
//     paddingHorizontal: 24,
//     paddingTop: 32,
//     paddingBottom: 100,
//   },
//   stylistName: {
//     fontSize: 32,
//     fontFamily: 'Inter-Bold',
//     color: '#FFFFFF',
//     marginBottom: 24,
//   },
//   statsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 32,
//   },
//   stat: {
//     flex: 1,
//   },
//   statLabel: {
//     fontSize: 12,
//     fontFamily: 'Inter-Medium',
//     color: '#666666',
//     marginBottom: 4,
//     letterSpacing: 1,
//   },
//   statValue: {
//     fontSize: 24,
//     fontFamily: 'Inter-Bold',
//     color: '#FFFFFF',
//   },
//   learnMoreButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 16,
//     marginBottom: 24,
//   },
//   learnMoreText: {
//     fontSize: 16,
//     fontFamily: 'Inter-Medium',
//     color: '#FFFFFF',
//     marginRight: 8,
//   },
//   chevron: {
//     transform: [{ rotate: '0deg' }],
//   },
//   chevronRotated: {
//     transform: [{ rotate: '180deg' }],
//   },
//   expandedContent: {
//     marginBottom: 32,
//   },
//   description: {
//     fontSize: 16,
//     fontFamily: 'Inter-Regular',
//     color: '#CCCCCC',
//     lineHeight: 24,
//   },
//   scheduleButton: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 25,
//     paddingVertical: 16,
//     alignItems: 'center',
//     marginTop: 16,
//   },
//   scheduleButtonText: {
//     color: '#1A1A1A',
//     fontSize: 16,
//     fontFamily: 'Inter-Medium',
//   },
// });
