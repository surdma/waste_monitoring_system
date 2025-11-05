"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslations } from "next-intl";
import useUser from "@/hooks/use-user";
import Link from "next/link";

const AuthSection = () => {
  const translate = useTranslations("Auth");
  const userHook = useUser();

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Tabs defaultValue="sign-in">
        <TabsList>
          <TabsTrigger value="sign-in" className="cursor-pointer">
            {translate("sign_in")}
          </TabsTrigger>
          <TabsTrigger value="sign-up" className="cursor-pointer">
            {translate("sign_up")}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="sign-in" className="w-full max-w-sm">
          <LoginSection translate={translate} userHook={userHook} />
        </TabsContent>
        <TabsContent value="sign-up">
          <RegisterSection translate={translate} userHook={userHook} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

interface AuthProps {
  translate: ReturnType<typeof useTranslations>;
  userHook: ReturnType<typeof useUser>;
}

const LoginSection: React.FC<AuthProps> = ({ translate, userHook }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center text-2xl">
          {translate("signin_welcome_title")}
        </CardTitle>
        <CardDescription>
          {translate("signin_card_description")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="flex flex-col gap-6" method="post">
          <div className="grid gap-2">
            <Label htmlFor="hospital_id">
              {translate("label_hospital_id")}
            </Label>
            <Input
              id="hospital_id"
              type="email"
              name="email"
              placeholder={translate("placeholder_hospital_id")}
              onChange={userHook.handleFormData}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">{translate("label_password")}</Label>
            <Input
              id="password"
              type="password"
              name="password"
              onChange={userHook.handleFormData}
              placeholder="*****************"
              required
            />
          </div>
          <div className="flex items-center">
            <Link
              href="#"
              className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
              title=""
            >
              {translate("signin_forgot_password")}
            </Link>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button
          type="submit"
          className="w-full"
          onClick={async () => await userHook.onLoginUser()}
        >
          {`${(userHook.isLoading && userHook.authMode === "basic_login") ? translate("loading") : translate("sign_in")}`}
        </Button>
        <Button
          variant="outline"
          className="w-full cursor-pointer"
          onClick={async () => await userHook.onGoogleLogin("google_signin")}
          disabled={userHook.isLoading && userHook.authMode === "google_signin"}
        >
          {translate("signin_google")}
        </Button>
        <Button
          variant="ghost"
          className="w-full cursor-pointer"
          onClick={() => userHook.onGuestLogin()}
        >
          {translate("guest_login")}
        </Button>
      </CardFooter>
    </Card>
  );
};

const RegisterSection: React.FC<AuthProps> = ({ translate, userHook }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center text-2xl">
          {translate("signup_card_title")}
        </CardTitle>
        <CardDescription>
          {translate("signup_card_description")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="flex flex-col gap-6" method="post">
          <div className="grid gap-2">
            <Label htmlFor="full_name">{translate("label_full_name")}</Label>
            <Input
              id="full_name"
              type="name"
              name="full_name"
              value={userHook.formData.full_name}
              onChange={userHook.handleFormData}
              placeholder={translate("placeholder_full_name")}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">{translate("label_email")}</Label>
            <Input
              id="email"
              type="email"
              name="email"
              value={userHook.formData.email}
              onChange={userHook.handleFormData}
              placeholder={translate("placeholder_email")}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">{translate("label_password")}</Label>
            <Input
              id="password"
              type="password"
              name="password"
              onChange={userHook.handleFormData}
              placeholder="********************"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="c_password">
              {translate("label_confirm_password")}
            </Label>
            <Input
              id="c_password"
              type="password"
              name="c_password"
              onChange={userHook.handleFormData}
              placeholder="********************"
              required
            />
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2 ">
       
         <Button
          type="submit"
          className="w-full"
          onClick={async () => await userHook.onRegisterUser()}
        >
          {`${(userHook.isLoading && userHook.authMode === "basic_signup") ? translate("loading") : translate("sign_up")}`}
        </Button>

        <Button
          variant="outline"
          className="w-full cursor-pointer"
          onClick={async () => await userHook.onGoogleLogin("google_signup")}
          disabled={userHook.isLoading && userHook.authMode === "google_signup"}
        >
          {translate("signup_google_button")}
        </Button>
      </CardFooter>
    </Card>
  );
};

export { AuthSection, LoginSection };
