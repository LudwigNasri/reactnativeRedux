import { NavigatorScreenParams } from "@react-navigation/native";

export type RootStackParams = {
    Login : undefined,
    Register : undefined,
    tabNavigation : undefined
}

export type HomeStackProps = {
    Home : { username? : string | null },
    Profile : { username? : string | null , email? : string | null },
    Posts : undefined
}

