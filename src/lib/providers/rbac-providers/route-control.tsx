import { FC, ReactNode, PropsWithChildren, useMemo, useContext } from "react";
import { useSession } from "next-auth/react";
import { Spinner } from "@/components/ui";
import { RoutingRules } from "./types";
import { RBACContext } from "./rbac-providers";

type RouteControlProperties = PropsWithChildren<{
  
  path?: string;
  
  rules?: RoutingRules;
  
  
  
  
  actions: ("create" | "read" | "update" | "delete")[];
  
  fallback?: ReactNode;
}>;

const RouteControl: FC<RouteControlProperties> = ({
  path,
  rules,
  actions = ["read"],
  fallback,
  children,
}) => {
  const session = useSession();
  const { canRead, canUpdate, canDelete, canCreate, resources, resource } =
    useContext(RBACContext)!;
  const _resourceNames = useMemo<string[]>(
    () => resources?.map((resource) => resource.name) ?? [],
    [resources],
  );

  const isAllowed = useMemo<boolean | undefined>(() => {
    let allowed = undefined;
    if (actions.includes("read")) {
      allowed = canRead(_resourceNames);
    }

    if (actions.includes("create")) {
      allowed = canCreate(_resourceNames);
    }

    if (actions.includes("update")) {
      allowed = canUpdate(_resourceNames);
    }

    if (actions.includes("delete")) {
      allowed = canDelete(_resourceNames);
    }

    if (path && rules) {
      const matchingRules = Array.from(rules.entries()).find(([pattern]) => {
        if (typeof pattern == "string") {
          return path === pattern;
        } else if (pattern instanceof RegExp) {
          return pattern.test(path);
        }

        return false;
      });

      if (matchingRules !== undefined) {
        const allowedResources = matchingRules[1];
        if (Array.isArray(allowedResources)) {
          allowed =
            allowedResources.find((allowedResource) =>
              _resourceNames.includes(allowedResource),
            ) !== undefined;
        } else {
          allowed = allowedResources(resource);
        }
      }
    }

    return allowed;
  }, [
    canRead,
    canUpdate,
    canDelete,
    canCreate,
    actions,
    path,
    rules,
    _resourceNames,
    resource,
  ]);
  if (
    isAllowed === undefined ||
    session.status === "loading" ||
    session.data === undefined
  ) {
    return (
      <div className="flex fixed top-0 bottom-0 left-0 right-0 z-[900] bg-white justify-center items-center h-screen w-full text-blue-500">
        <div className="flex flex-col gap-4 items-center">
          <img
            src={"/sv-icon.svg"}
            width={100}
            height={30}
            alt="SchoolViolation"
          />
          <Spinner size="xl" />
        </div>
      </div>
    );
  }
  return <>{isAllowed ? children : fallback}</>;
};

export { RouteControl };
