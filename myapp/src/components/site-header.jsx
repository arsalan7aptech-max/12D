import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { useContext } from "react"
import { ThemeContext } from "../context/ThemeContext"
import {useSelector} from "react-redux"

export function SiteHeader() {
  const [theme,changeTheme]=useContext(ThemeContext)
  const count=useSelector(state=>state.counter.value)
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 h-4 data-vertical:self-auto"
        />
        <h1 className="text-base font-medium">Documents</h1>
        <h2>theme:{theme}</h2>
        <button onClick={changeTheme}>Change</button>
        <h2>Count: {count}</h2>
      </div>
    </header>
  )
}
