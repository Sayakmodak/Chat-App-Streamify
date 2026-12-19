import React from 'react'
import {LoaderIcon} from "lucide-react";
import { useStore } from '../lib/themeStore';

const PageLoader = () => {
  const {theme} = useStore();
  return (
    <div className='min-h-screen flex items-center justify-center' data-theme={theme}>
    <LoaderIcon className="animate-spin size-10 text-primary"/>

    </div>
  )
}

export default PageLoader
