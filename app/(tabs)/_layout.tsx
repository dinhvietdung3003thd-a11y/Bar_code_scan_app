import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';

type TabIconProps = {
  focused: boolean;
  iconName: React.ComponentProps<typeof Feather>['name'];
};

function TabIcon({ focused, iconName }: TabIconProps) {
  const isCart = iconName === 'shopping-cart';

  return (
    <View
      style={[
        styles.iconWrapper,
        focused && {
          backgroundColor: isCart ? '#FFF0E9' : '#EAF7FF',
        },
      ]}
    >
      <Feather
        name={iconName}
        size={20}
        color={
          focused
            ? isCart
              ? '#F08F5F'
              : '#42C8FF'
            : '#B7B7B7'
        }
      />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} iconName="home" />
          ),
        }}
      />

      <Tabs.Screen
        name="scan"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} iconName="briefcase" />
          ),
        }}
      />

      <Tabs.Screen
        name="cart"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} iconName="shopping-cart" />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 12,
    height: 86,
    borderTopWidth: 0,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -7 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 10,
    paddingTop: 12,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});