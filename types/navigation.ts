import { NavigatorScreenParams } from "@react-navigation/native";

export type RootStackParams = {
    Login : undefined,
    Register : undefined,
    tabNavigation : { username : string }
}

export type HomeStackProps = {
    Home : { username : string },
    Profile : { username : string }
}

